import {Router} from 'express';
import authenticate from '../middlewares/authMiddleware';
import {
    BEARER_STRATEGY,
    EVENT_CATEGORIES_ROUTE,
    EVENT_LOCATIONS_ROUTE,
    ID_PATH,
    ROOT,
    USER,
} from '@common/constants/routeNames';
import eventController from '../controllers/eventController';
import {zodValidate} from '../middlewares/zodValidationMiddleware';
import zodSchemas from '@common/zod/zod';
import {t} from 'i18next';

const router: Router = Router();
const eventSchema = zodSchemas(t).eventSchema;
const updateEventSchema = zodSchemas(t).updateEventSchema;

router.get(ROOT, eventController.getAllEvents);
router.get(USER, authenticate(BEARER_STRATEGY), eventController.getEventsByUser);
router.get(EVENT_CATEGORIES_ROUTE, eventController.getAllEventCategories);
router.get(EVENT_LOCATIONS_ROUTE, eventController.getAllEventLocations);
router.get(ID_PATH, authenticate(BEARER_STRATEGY), eventController.findEventById);
router.post(ROOT, zodValidate(eventSchema), authenticate(BEARER_STRATEGY), eventController.create);
router.patch(
    ID_PATH,
    zodValidate(updateEventSchema),
    authenticate(BEARER_STRATEGY),
    eventController.update
);
router.delete(ID_PATH, authenticate(BEARER_STRATEGY), eventController.delete);

export default router;
