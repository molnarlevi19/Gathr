import {Router} from 'express';
import userController from '../controllers/userController';
import {BEARER_STRATEGY, LANGUAGE} from '@common/constants/routeNames';
import authenticate from '../middlewares/authMiddleware';

const router = Router();

router.get(LANGUAGE, userController.getAllLanguages);
router.post(LANGUAGE, authenticate(BEARER_STRATEGY), userController.selectLanguage);

export default router;
