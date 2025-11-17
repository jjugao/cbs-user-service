import { Request, Response } from 'express';
import { RegistrationService } from '../services/registration.service';
import { DeviceActivationService } from '../services/device-activation.service';
import {
    RegistrationRequest,
    RegistrationErrorResponse,
    UregUserDetailsResponse
} from '../models';
import { CustomError, ValidationError } from '../errors';
import logger from '../utils/logger';
import config from '../config';
import { RegistrationValidationErrors } from '../types/enums';

export class RegistrationController {
    private registrationService: RegistrationService;
    private deviceActivationService: DeviceActivationService;

    constructor() {
        this.registrationService = new RegistrationService();
        this.deviceActivationService = new DeviceActivationService();
    }

    public handleRegistrationWithDeviceActivation  = async (req: Request, res: Response): Promise<void> => {
        const { deviceId  } = req.body;

        const result = await this.registerUser(req, res);

        res.status(200).json({
            success: true,
            userId: result.user.custId,
            deviceId,
            activationCode: this.deviceActivationService.generateActivationCode(true),
            deviceToken: this.deviceActivationService.generateDeviceToken()
        });

    }

    public handleRegistration = async (req: Request, res: Response): Promise<void> => {
        const result = await this.registerUser(req, res);

        res.status(200).json({
            success: true,
            userId: result.user.custId
        });
    }

    private registerUser = async (req: Request, res: Response): Promise<UregUserDetailsResponse> => {
        try {
            // Check if any credentials are passed in query params instead of form body
            const queryCredentials = ['locale', 'birthdate', 'password1', 'password2', 'country',
                'deviceId', 'emailAddress', 'firstName', 'lastName', 'gender', 'masterProductId',
                'optIn', 'platformType', 'zip'];

            const credentialsInQuery = queryCredentials.some(field => req.query[field] !== undefined);
            if (credentialsInQuery) {
                res.status(400).json({
                    errorCode: 'REGISTRATION_VALIDATION_ERRORS',
                    errors: {
                        general: 'Credentials must be passed in form body, not query parameters'
                    },
                    success: false
                } as RegistrationErrorResponse);
                throw new Error('Registration failed: Invalid credentials in query');
            }

            // Extract registration data from form body.
            const registrationData: RegistrationRequest = {
                locale: req.body.locale,
                birthDate: req.body.birthday,
                password1: req.body.password,
                password2: req.body.confirmPassword,
                country: req.body.country,
                deviceId: req.body.deviceId,
                emailAddress: req.body.email,
                firstName: req.body.firstName,
                lastName: req.body.lastName,
                gender: req.body.gender,
                masterProductId: config.ureg?.mpid?.app,
                optIn: req.body.optIn === 'true' || req.body.optIn === true,
                platformType: req.body.platformType,
                zip: req.body.zip
            };

            // Validate the registration data.
            const validationErrors = this.registrationService.validateRegistrationData(registrationData);

            if (validationErrors) {
                res.status(400).json({
                    errorCode: 'REGISTRATION_VALIDATION_ERRORS',
                    errors: validationErrors,
                    success: false
                } as RegistrationErrorResponse);
                throw new Error('Registration failed: Validation errors');
            }

            // Process the registration.
            return await this.registrationService.registerUser(registrationData);

        } catch (error: any) {
            logger.debug(`Registration error: ${error?.message}`);

            if (error instanceof CustomError) {
                if (error instanceof ValidationError
                    && error.details?.type === 'RegistrationUserExistsException'
                ) {
                    // Check if email already exists based on UREG error response.
                    // Please see src/test/stubs/ureg_registration_error_duplicate_email.json for actual response from UREG.
                    res.status(400).json({
                        errorCode: 'REGISTRATION_VALIDATION_ERRORS',
                        errors: {
                            emailAddress: RegistrationValidationErrors.EMAILALREADYEXISTS
                        },
                        success: false
                    } as RegistrationErrorResponse);
                    throw new Error('Registration failed: Email already exists');
                } else {
                    res.status(error.status).json({
                        error: error.serializeError()
                    });
                    throw error; // Re-throw the custom error after sending response
                }

            } else {
                res.status(500).json({
                    errorCode: 'INTERNAL_SERVER_ERROR',
                    errors: {
                        general: 'An unexpected error occurred during registration'
                    },
                    success: false
                } as RegistrationErrorResponse);
                throw new Error('Registration failed: Internal Server Error');
            }
        }
    }
}
