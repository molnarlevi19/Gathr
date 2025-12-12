import passport from 'passport';
import authService from '../services/authService';
import {SafeUser} from '../types/SafeUser';
import {Strategy as LocalStrategy} from 'passport-local';
import {Strategy as BearerStrategy} from 'passport-http-bearer';

passport.use(
    new LocalStrategy(
        {usernameField: 'email'},
        async (email: string, password: string, done): Promise<void> => {
            try {
                const user: SafeUser | false = await authService.validateUser(email, password);
                if (!user) {
                    return done(null, false);
                }

                return done(null, user);
            } catch (error) {
                return done(error);
            }
        }
    )
);

passport.use(
    new BearerStrategy(async (token: string, done): Promise<void> => {
        try {
            const user: SafeUser | false = await authService.validateToken(token);
            if (!user) {
                return done(null, false);
            }

            return done(null, user);
        } catch (error) {
            return done(error);
        }
    })
);

export default passport;
