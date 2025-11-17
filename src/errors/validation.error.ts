import { CustomError } from './custom.error';

export class ValidationError extends CustomError {
    status = 400;

    constructor(message: string, path: string, details: any) {
        super(message);
        this.path = path;
        this.details = details;
        Object.setPrototypeOf(this, ValidationError.prototype);
    }
}
