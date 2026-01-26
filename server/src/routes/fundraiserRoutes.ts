import {Router} from 'express';
import authenticate from '../middlewares/authMiddleware';
import {
    BEARER_STRATEGY,
    FUNDRAISER_STATUSES_ROUTE,
    ID_PATH,
    ROOT,
    USER,
} from '@common/constants/routeNames';
import fundraiserController from '../controllers/fundraiserController';
import {zodValidate} from '../middlewares/zodValidationMiddleware';
import zodSchemas from '@common/zod/zod';
import {t} from 'i18next';

const router: Router = Router();
const fundraiserSchema = zodSchemas(t).fundraiserSchema;
const updateFundraiserSchema = zodSchemas(t).updateFundraiserSchema;

router.get(ROOT, fundraiserController.getAllFundraisers);
router.get(FUNDRAISER_STATUSES_ROUTE, fundraiserController.getAllFundraiserStatuses);
router.get(USER, authenticate(BEARER_STRATEGY), fundraiserController.getFundraisersByUser);
router.get(ID_PATH, authenticate(BEARER_STRATEGY), fundraiserController.findFundraiserById);
router.post(
    ROOT,
    zodValidate(fundraiserSchema),
    authenticate(BEARER_STRATEGY),
    fundraiserController.create
);
router.patch(
    ID_PATH,
    zodValidate(updateFundraiserSchema),
    authenticate(BEARER_STRATEGY),
    fundraiserController.update
);
router.delete(ID_PATH, authenticate(BEARER_STRATEGY), fundraiserController.delete);

export default router;
