export function getRandomElement<T>(arr: T[]): T {
    if (arr.length === 0) {
        throw new Error('Array for getRandomElement cannot be empty.');
    }
    const randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex]!;
}
