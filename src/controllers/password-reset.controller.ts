import { Request, Response } from 'express';
import { PasswordResetService } from '../services/password-reset.service';
import { CustomError } from '../errors';

export class PasswordResetController {
    private passwordResetService: PasswordResetService;

    constructor() {
        this.passwordResetService = new PasswordResetService();
    }

    /**
     * Handler for password reset request.
     *
     * @param req
     * @param res
     */
    public handlePasswordResetRequest = async (req: Request, res: Response): Promise<void> => {
        try {

            // Extract email from form data (req.body)
            const { email } = req.body;

            // Validate required parameters
            if (!email) {
                res.status(400).json({
                    errorCode: "MISSING_PARAMETER",
                    message: "Email is required",
                    success: false
                });
                return;
            }

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                res.status(400).json({
                    errorCode: "INVALID_EMAIL",
                    message: "Invalid email format",
                    success: false
                });
                return;
            }

            // Call the password reset service
            const result = await this.passwordResetService.requestPasswordReset(email);

            // Return success response
            res.status(200).json(result);

        } catch (error: any) {
            if (error instanceof CustomError) {
                res.status(error.status).json({
                    error: error.serializeError()
                });
            } else {
                // Handle UREG service errors or other issues
                if (error.message && error.message.includes('INVALID_CREDENTIALS')) {
                    res.status(401).json({
                        errorCode: "INVALID_CREDENTIALS",
                        message: "Invalid username/password pair",
                        success: false
                    });
                } else {
                    res.status(404).json({
                        message: `Error from attempting to reset password.`,
                        success: false
                    });
                }
            }
            return;
        }
    }
}
