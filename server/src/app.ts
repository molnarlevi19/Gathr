import {errorHandler} from './middlewares/errorHandler';
import express, {Express} from 'express';
import middleware from 'i18next-http-middleware';
import i18next from '../i18n';
import passport from 'passport';
import authRoutes from './routes/authRoutes';
import {BASE_USER_API} from '@common/constants/routeNames';

const app: Express = express();

app.use(express.json());
app.use(middleware.handle(i18next));
app.use(passport.initialize());

app.use(BASE_USER_API, authRoutes);

app.use(errorHandler);

export default app;
