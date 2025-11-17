import { CustomError } from './custom.error';

export class ResourceMissingError extends CustomError {
    status = 404;

    constructor(message: string, path: string, details?: any) {
        super(message);
        this.path = path;
        this.details = details;
        Object.setPrototypeOf(this, ResourceMissingError.prototype);
    }
}
