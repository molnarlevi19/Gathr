import {Router} from 'express';
import authController from '../controllers/authController';
import {zodValidate} from '../middlewares/zodValidationMiddleware';
import zodSchemas from '@common/zod/zod';
import {
    BEARER_STRATEGY,
    GET_CURRENT_PROFILE,
    LOCAL_STRATEGY,
    LOGIN,
    LOGOUT,
    REGISTER,
} from '@common/constants/routeNames';
import authenticate from '../middlewares/authMiddleware';

const router = Router();
const userRegisterSchema = zodSchemas().registerSchema;
const userLoginSchema = zodSchemas().loginSchema;

router.post(REGISTER, zodValidate(userRegisterSchema), authController.register);
router.post(
    LOGIN,
    zodValidate(userLoginSchema),
    authenticate(LOCAL_STRATEGY),
    authController.login
);
router.get(GET_CURRENT_PROFILE, authenticate(BEARER_STRATEGY), authController.getProfile);
router.post(LOGOUT, authenticate(BEARER_STRATEGY), authController.logout);

export default router;
