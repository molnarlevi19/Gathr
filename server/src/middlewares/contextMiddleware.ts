import {Request, Response, NextFunction} from 'express';
import {requestContext} from '../config/requestContext';
import {APP_LANGUAGE_HEADER, DEFAULT_APP_LANGUAGE} from '@common/constants/constants';

export async function contextMiddleware(req: Request, res: Response, next: NextFunction) {
    const rawValue: string | string[] | undefined = req.headers[APP_LANGUAGE_HEADER];
    const lang: string = (Array.isArray(rawValue) ? rawValue[0] : rawValue) || DEFAULT_APP_LANGUAGE;

    if (req.i18n) {
        await req.i18n.changeLanguage(lang);
    }

    const store = {
        translate: req.t ? req.t : (key: string) => key,
    };

    requestContext.run(store, next);
}
