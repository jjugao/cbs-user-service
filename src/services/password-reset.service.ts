import { apiRequest } from '../client/ureg.client';
import {
    PasswordResetRequest,
    PasswordResetResponse
} from '../models';

export class PasswordResetService {

    /**
     * Send password reset email request to UREG service.
     *
     * @param email The email address to send reset instructions to
     * @param authToken Authentication token
     * @param locale Locale for the email (e.g., en-us)
     * @returns Promise<PasswordResetResponse>
     */
    public async requestPasswordReset(
        email: string
    ): Promise<PasswordResetResponse> {
        const requestData: PasswordResetRequest = {
            emailAddress: email
        };

        const response = await apiRequest<any>('/messaging/forgotPassword', 'POST', requestData);

        return this.parsePasswordResetResponse(response);
    }

    /**
     * Parse the password reset response from the UREG response.
     *
     * @param response
     * @private
     */
    private parsePasswordResetResponse(response: any): PasswordResetResponse {
        // Assume the UREG service returns a success field, or we determine success based on response.
        return {
            success: response?.success || true
        } as PasswordResetResponse;
    }
}
