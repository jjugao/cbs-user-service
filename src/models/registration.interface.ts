/**
 * Interface for user registration request data
 */
export interface RegistrationRequest {
    locale: string;
    birthDate: string;
    password1: string;
    password2: string;
    country: string;
    deviceId: string;
    emailAddress: string;
    firstName: string;
    lastName: string;
    gender: string;
    masterProductId: string;
    optIn: boolean;
    platformType: string;
    zip: string;
}

/**
 * Interface for registration validation error response
 */
export interface RegistrationErrorResponse {
    errorCode: string;
    errors: {
        [key: string]: string;
    };
    success: boolean;
}

