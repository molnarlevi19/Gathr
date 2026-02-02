import config from '../config/config';
import logger from '../logger/logger';
import {SafeUser} from '../types/SafeUser';
import stripe from '../utils/stripe';
import Stripe from 'stripe';
import userRepository from '../repositories/userRepository';
import {
    STRIPE_BILLING_FAILED,
    STRIPE_PAYMENT_STATUS_PAID,
    STRIPE_SESSION_COMPLETED,
    STRIPE_SUBSCRIPTION_DELETED,
    STRIPE_USER_STATUS_ACTIVE,
    SUBSCRIPTION_TYPE,
} from '@common/constants/constants';

declare module 'stripe' {
    // eslint-disable-next-line @typescript-eslint/no-namespace
    namespace Stripe {
        interface Subscription {
            current_period_end: number;
        }
    }
}

const stripeService = {
    membershipCheckout: async (user: SafeUser) => {
        const session = await stripe.checkout.sessions.create({
            mode: SUBSCRIPTION_TYPE,
            customer_email: user!.email,
            line_items: [
                {
                    price: config.stripePremium,
                    quantity: 1,
                },
            ],
            metadata: {
                userId: user.id.toString(),
            },
            success_url: `${config.baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${config.baseUrl}/membership?status=cancel`,
        });

        logger.info('Session created successfully:', session.id);
        return {url: session.url};
    },

    handleWebhookEvent: async (event: Stripe.Event) => {
        switch (event.type) {
            case STRIPE_SESSION_COMPLETED:
                const session = event.data.object as Stripe.Checkout.Session;
                if (session.metadata?.userId) {
                    await userRepository.updateUserMembership(
                        parseInt(session.metadata.userId),
                        session.customer as string
                    );
                    logger.info(`Membership activated for user ${session.metadata.userId}`);
                }
                break;

            case STRIPE_SUBSCRIPTION_DELETED:
                const subscription = event.data.object as Stripe.Subscription;
                if (subscription.customer) {
                    const cancelAt: Date = subscription.ended_at
                        ? new Date(subscription.ended_at * 1000)
                        : new Date();

                    await userRepository.revokeUserMembership(
                        subscription.customer as string,
                        cancelAt
                    );
                    logger.info(`Membership revoked for customer ${subscription.customer}`);
                }
                break;

            case STRIPE_BILLING_FAILED:
                const invoice = event.data.object as Stripe.Invoice;
                const customerId = invoice.customer as string;
                logger.warn(`Recurring payment failed for customer ${customerId}. Action needed.`);
                break;

            default:
                logger.debug(`Unhandled event type ${event.type}`);
                break;
        }
    },

    verifySession: async (sessionId: string) => {
        const session = await stripe.checkout.sessions.retrieve(sessionId);
        return {valid: session.payment_status === STRIPE_PAYMENT_STATUS_PAID};
    },

    cancelSubscription: async (user: SafeUser) => {
        if (!user.stripe_customer_id) return false;

        const subscriptions = await stripe.subscriptions.list({
            customer: user.stripe_customer_id,
            status: STRIPE_USER_STATUS_ACTIVE,
            limit: 1,
        });

        if (subscriptions.data.length === 0) return false;

        const deletedSubscription = await stripe.subscriptions.update(subscriptions.data[0]!.id, {
            cancel_at_period_end: true,
        });

        const timestamp: number =
            deletedSubscription.cancel_at ?? deletedSubscription.current_period_end;
        const endsAtDate = new Date(timestamp * 1000);

        await userRepository.scheduleCancellation(user.stripe_customer_id, endsAtDate);
        return {
            ends_at: new Date(timestamp * 1000),
        };
    },
};

export default stripeService;
