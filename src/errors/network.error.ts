import { CustomError } from './custom.error';

export class NetworkError extends CustomError {
    status = 500;

    constructor(message: string, path: string, details?: any) {
        super(message);
        this.path = path;
        this.details = details;
        Object.setPrototypeOf(this, NetworkError.prototype);
    }

}
