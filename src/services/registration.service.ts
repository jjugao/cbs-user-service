import { apiRequest } from '../client/ureg.client';
import {
    RegistrationRequest,
    UregUserDetailsResponse
} from '../models';
import { CommonUtils } from '../utils/common.utils';
import { RegistrationValidationErrors } from '../types/enums';

export class RegistrationService {

    public async registerUser(registrationData: RegistrationRequest): Promise<UregUserDetailsResponse> {
        // Call to UREG API for user registration
        return await apiRequest<UregUserDetailsResponse>('/user/details', 'POST', registrationData);
    }

    /**
     * Validates the registration request data
     * @param data Registration request data
     * @returns Object with validation errors or null if valid
     */
    public validateRegistrationData(data: RegistrationRequest): { [key: string]: string } | null {
        const errors: { [key: string]: string } = {};

        // Required field validations
        if (!data.firstName || data.firstName.trim() === '') {
            errors.firstName = RegistrationValidationErrors.REQUIRED;
        } else if (!/^[a-zA-Z\s]+$/.test(data.firstName)) {
            errors.firstName = RegistrationValidationErrors.INVALID;
        }

        if (!data.lastName || data.lastName.trim() === '') {
            errors.lastName = RegistrationValidationErrors.REQUIRED;
        } else if (!/^[a-zA-Z\s]+$/.test(data.lastName)) {
            errors.lastName = RegistrationValidationErrors.INVALID;
        }

        if (!data.emailAddress || data.emailAddress.trim() === '') {
            errors.emailAddress = RegistrationValidationErrors.REQUIRED;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.emailAddress)) {
            errors.emailAddress = RegistrationValidationErrors.INVALID;
        }

        if (!data.password1 || data.password1.trim() === '') {
            errors.password1 = RegistrationValidationErrors.REQUIRED;
        } else if (data.password1.length < 6) {
            errors.password1 = RegistrationValidationErrors.INVALID;
        }

        if (!data.password2 || data.password2.trim() === '') {
            errors.password2 = RegistrationValidationErrors.REQUIRED;
        } else if (data.password2 !== data.password2) {
            errors.password2 = RegistrationValidationErrors.INVALID;
        }

        if (!data.birthDate || data.birthDate.trim() === '') {
            errors.birthDate = RegistrationValidationErrors.REQUIRED;
        } else {
            const age = CommonUtils.getAge(data.birthDate);
            if (age < 13) {
                errors.birthDate = RegistrationValidationErrors.TOOYOUNG;
            }
        }

        if (!data.zip || data.zip.trim() === '') {
            errors.zip = RegistrationValidationErrors.REQUIRED;
        } else if (!/^\d{5}(-\d{4})?$/.test(data.zip)) {
            errors.zip = RegistrationValidationErrors.INVALID;
        }

        if (data.optIn === undefined || data.optIn === null) {
            errors.optIn = RegistrationValidationErrors.REQUIRED;
        }

        // Optional field validations (if provided)
        if (data.gender && !['M', 'F', 'O', 'P'].includes(data.gender)) {
            errors.gender = RegistrationValidationErrors.INVALID;
        }

        if (data.country && data.country.length !== 2) {
            errors.country = RegistrationValidationErrors.INVALID;
        }

        if (data.locale && !/^[a-z]{2}(-[a-z]{2})?$/i.test(data.locale)) {
            // support both en and en-US formats
            errors.locale = RegistrationValidationErrors.INVALID;
        }

        return Object.keys(errors).length > 0 ? errors : null;
    }
}
