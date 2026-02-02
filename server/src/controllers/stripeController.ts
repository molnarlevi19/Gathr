import {Request, Response} from 'express';
import logger from '../logger/logger';
import {
    INTERNAL_SERVER_ERROR_STATUS,
    BAD_REQUEST_STATUS,
    OK_HTTP,
    NOT_FOUND_STATUS,
} from '@common/constants/statusCodes';
import apiResponse from '@utils/apiResponse';
import stripe from '../utils/stripe';
import Stripe from 'stripe';
import config from '../config/config';
import stripeService from '../services/stripeService';

const ENDPOINT_SECRET: string | undefined = config.signingSecret;
const stripeController = {
    membershipCheckout: async (req: Request, res: Response) => {
        try {
            const user = req.user;
            const result = await stripeService.membershipCheckout(user!);

            return apiResponse.success(
                res,
                req.t('ui.page.membership.session_created'),
                OK_HTTP,
                result
            );
        } catch (err: unknown) {
            logger.error('Stripe error: ', err);
            apiResponse.error(
                res,
                req.t('ui.page.membership.session_failed'),
                INTERNAL_SERVER_ERROR_STATUS,
                err
            );
        }
    },

    membershipWebhook: async (req: Request, res: Response) => {
        if (!ENDPOINT_SECRET) {
            logger.error('Stripe signing secret is missing from config.');
            return res.sendStatus(INTERNAL_SERVER_ERROR_STATUS);
        }

        const signature = req.headers['stripe-signature'];
        if (!signature) {
            return res
                .status(BAD_REQUEST_STATUS)
                .send(req.t('ui.page.membership.no_signature_stripe'));
        }

        let event: Stripe.Event;

        try {
            event = stripe.webhooks.constructEvent(req.body, signature, ENDPOINT_SECRET);
        } catch (err: unknown) {
            logger.warn(`Webhook signature verification failed.`, err);
            return res.sendStatus(BAD_REQUEST_STATUS);
        }

        try {
            await stripeService.handleWebhookEvent(event);
        } catch (err) {
            logger.error('Error processing webhook event', err);
        }

        res.json({received: true});
    },

    verifySession: async (req: Request, res: Response) => {
        try {
            const {session_id} = req.query;

            if (!session_id || typeof session_id !== 'string') {
                return res.status(BAD_REQUEST_STATUS).json({valid: false});
            }

            const result = await stripeService.verifySession(session_id);

            return res.json(result);
        } catch (err: unknown) {
            logger.warn('Webhook verification failed.', err);
            return res.status(BAD_REQUEST_STATUS).json({valid: false});
        }
    },

    cancelSubscription: async (req: Request, res: Response) => {
        try {
            const user = req.user;

            if (!user || !user.stripe_customer_id) {
                return res
                    .status(BAD_REQUEST_STATUS)
                    .json({error: req.t('ui.page.membership.no_subscription_info')});
            }

            const result: {ends_at: Date} | false = await stripeService.cancelSubscription(user);

            if (!result) {
                return res
                    .status(NOT_FOUND_STATUS)
                    .json({error: req.t('ui.page.membership.no_active_subscription')});
            }

            return res.json(result);
        } catch (err: unknown) {
            logger.error('Cancel Error:', err);
            return res
                .status(INTERNAL_SERVER_ERROR_STATUS)
                .json({error: req.t('ui.page.membership.cancel_fail')});
        }
    },
};

export default stripeController;
