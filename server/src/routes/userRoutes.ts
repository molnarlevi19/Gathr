import {Router} from 'express';
import {BEARER_STRATEGY, REPORT_DOWNLOAD_ROUTE} from '@common/constants/routeNames';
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

export default router;
