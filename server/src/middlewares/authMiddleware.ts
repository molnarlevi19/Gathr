import {Request, Response, NextFunction} from 'express';
import {User} from '@prisma/client';
import passport from '../auth/passport';
import {INVALID_CREDENTIALS} from '@common/constants/errors';
import {UNAUTHORIZED_STATUS} from '@common/constants/statusCodes';

interface AuthInfo {
    message: string;
}

const authenticate = (strategy: string) => (req: Request, res: Response, next: NextFunction) => {
    passport.authenticate(
        strategy,
        {session: false},
        (err: Error, user: User | false, info: AuthInfo) => {
            if (err) {
                return next(err);
            }

            if (!user) {
                const message = info?.message || INVALID_CREDENTIALS;
                return res.status(UNAUTHORIZED_STATUS).json({message});
            }

            req.user = user;
            next();
        }
    )(req, res, next);
};

export default authenticate;
