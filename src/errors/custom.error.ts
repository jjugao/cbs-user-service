export abstract class CustomError extends Error {
    abstract status: number;
    details: any = null;
    path: string = '/';

    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, CustomError.prototype);
    }

    serializeError(): object {
        return {
            'message': this.message,
            'status': this.status,
            'path': this.path,
            'timestamp': Date.now()
        };
    };

}
