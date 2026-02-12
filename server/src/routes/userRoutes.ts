import {Router} from 'express';
import {
    BEARER_STRATEGY,
    REPORT_DOWNLOAD_ROUTE,
    SEND_VERIFY_EMAIL_API,
    VERIFY_EMAIL_API,
} from '@common/constants/routeNames';
import authenticate from '../middlewares/authMiddleware';
import userController from '../controllers/userController';
import {contextMiddleware} from '../middlewares/contextMiddleware';

const router = Router();

router.get(
    REPORT_DOWNLOAD_ROUTE,
    authenticate(BEARER_STRATEGY),
    contextMiddleware,
    userController.getUserInfoPdf
);
router.get(VERIFY_EMAIL_API, userController.confirmEmailVerification);
router.post(
    SEND_VERIFY_EMAIL_API,
    authenticate(BEARER_STRATEGY),
    contextMiddleware,
    userController.sendVerificationEmail
);

export default router;
