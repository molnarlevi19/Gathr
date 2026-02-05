import {AsyncLocalStorage} from 'async_hooks';

export interface RequestStore {
    translate: (key: string) => string;
}

export const requestContext = new AsyncLocalStorage<RequestStore>();
