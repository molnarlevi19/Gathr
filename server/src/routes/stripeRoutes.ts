import {Router} from 'express';
import authenticate from '../middlewares/authMiddleware';
import {
    BEARER_STRATEGY,
    STRIPE_CANCEL_ROUTE,
    STRIPE_CHECKOUT_ROUTE,
    STRIPE_VERIFY_SESSION_ROUTE,
} from '@common/constants/routeNames';
import stripeController from '../controllers/stripeController';

const router: Router = Router();

router.get(
    STRIPE_CHECKOUT_ROUTE,
    authenticate(BEARER_STRATEGY),
    stripeController.membershipCheckout
);
router.get(STRIPE_VERIFY_SESSION_ROUTE, stripeController.verifySession);
router.post(
    STRIPE_CANCEL_ROUTE,
    authenticate(BEARER_STRATEGY),
    stripeController.cancelSubscription
);

export default router;
