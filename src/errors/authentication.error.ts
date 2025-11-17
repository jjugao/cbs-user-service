import { CustomError } from './custom.error';

export class AuthenticationError extends CustomError {
    status = 401;

    constructor(message: string, path: string, details?: any) {
        super(message);
        this.path = path;
        this.details = details;
        Object.setPrototypeOf(this, AuthenticationError.prototype);
    }
}
