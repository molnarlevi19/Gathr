import {errorHandler} from './middlewares/errorHandler';
import express, {Express} from 'express';
import middleware from 'i18next-http-middleware';
import cors from 'cors';
import i18next from '../i18n';
import passport from 'passport';
import authRoutes from './routes/authRoutes';
import languageRoutes from './routes/languageRoutes';
import {
    BASE_API,
    BASE_EVENT_API,
    BASE_FUNDRAISER_API,
    BASE_ORG_API,
    BASE_USER_API,
} from '@common/constants/routeNames';
import organizationRoutes from './routes/organizationRoutes';
import eventRoutes from './routes/eventRoutes';
import fundraiserRoutes from './routes/fundraiserRoutes';

const app: Express = express();

const corsOptions = {
    origin: 'http://localhost:5173',
    credentials: true,
};

app.use(express.json());
app.use(cors(corsOptions));
app.use(middleware.handle(i18next));
app.use(passport.initialize());

app.use(BASE_USER_API, authRoutes);
app.use(BASE_API, languageRoutes);
app.use(BASE_ORG_API, organizationRoutes);
app.use(BASE_EVENT_API, eventRoutes);
app.use(BASE_FUNDRAISER_API, fundraiserRoutes);

app.use(errorHandler);

export default app;
