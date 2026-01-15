import {Router} from 'express';
import authenticate from '../middlewares/authMiddleware';
import {BEARER_STRATEGY, ID_PATH, ROOT} from '@common/constants/routeNames';
import organizationController from '../controllers/organizationController';
import {zodValidate} from '../middlewares/zodValidationMiddleware';
import zodSchemas from '@common/zod/zod';
import {t} from 'i18next';

const router = Router();
const organizationSchema = zodSchemas(t).organizationSchema;
const updateOrganizationSchema = organizationSchema.partial();

router.get(ROOT, authenticate(BEARER_STRATEGY), organizationController.index);
router.get(ID_PATH, authenticate(BEARER_STRATEGY), organizationController.findOrganizationById);
router.post(
    ROOT,
    zodValidate(organizationSchema),
    authenticate(BEARER_STRATEGY),
    organizationController.create
);
router.patch(
    ID_PATH,
    zodValidate(updateOrganizationSchema),
    authenticate(BEARER_STRATEGY),
    organizationController.update
);
router.delete(ID_PATH, authenticate(BEARER_STRATEGY), organizationController.delete);

export default router;
