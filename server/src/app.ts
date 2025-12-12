import {errorHandler} from './middlewares/errorHandler';
import passport from 'passport';
import authRoutes from './routes/authRoutes';
import {BASE_USER_API} from '@common/constants/routeNames';
import express from 'express';

const app = express();

app.use(express.json());
app.use(passport.initialize());

app.use(BASE_USER_API, authRoutes);

app.use(errorHandler);

export default app;
