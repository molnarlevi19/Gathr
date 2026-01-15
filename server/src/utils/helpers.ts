import {ARRAY_CANT_BE_EMPTY} from '@common/constants/errors';

export function getRandomElement<T>(arr: T[]): T {
    if (arr.length === 0) {
        throw new Error(ARRAY_CANT_BE_EMPTY);
    }
    const randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex]!;
}
