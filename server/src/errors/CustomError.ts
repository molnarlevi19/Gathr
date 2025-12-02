export abstract class CustomError extends Error {
    protected constructor(public message: string) {
        super(message);
        Object.setPrototypeOf(this, CustomError.prototype);
    }

    abstract statusCode: number;

    abstract serialize(): { message: string };
}
