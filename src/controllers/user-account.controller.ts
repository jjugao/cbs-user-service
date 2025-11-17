import { Request, Response } from 'express';
import { UserAccountService } from '../services/user-account.service';
import { AuthenticationService } from '../services/authentication.service';
import { UregUserRequest } from '../models';
import { CustomError } from '../errors';

export class UserAccountController {
    private authService: AuthenticationService;
    private userAccountService: UserAccountService;

    constructor() {
        this.authService = new AuthenticationService();
        this.userAccountService = new UserAccountService();
    }
    /**
     * @swagger
     * /apps-api/v2.0/{device}/user/account/profiles.json:
     *   get:
     *     summary: Get user profiles
     *     tags: [User Account]
     *     parameters:
     *       - in: path
     *         name: device
     *         required: true
     *         schema:
     *           type: string
     *           enum: [androidphone, androidtv, appletv, appletvos, iphone, ipad, roku]
     *         description: Device type
     *       - in: query
     *         name: at
     *         required: true
     *         schema:
     *           type: string
     *         description: Authentication token
     *       - in: query
     *         name: dma
     *         required: false
     *         schema:
     *           type: integer
     *           format: int32
     *         description: DMA code
     *       - in: query
     *         name: stationId
     *         required: false
     *         schema:
     *           type: integer
     *           format: int32
     *         description: Station ID
     *     responses:
     *       200:
     *         description: Successful response
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/UserProfilesResponse'
     *       401:
     *         description: Unauthorized
     *       404:
     *         description: Not Found
     *       405:
     *         description: Method Not Allowed
     */

    public getUserAccountProfile = async (req: Request, res: Response): Promise<void> => {
        try {
            const userId = this.authService.getUserIdFromCbsComCookie(req);
            const result = await this.userAccountService.getUserProfiles({
                custId: userId
            } as UregUserRequest);

            res.status(200).json(
                {
                    profiles: [ result ],
                    success: true
                }
            );

        } catch (error: any) {
            if (error instanceof CustomError) {
                res.status(error.status).json({
                    error: error.serializeError()
                });
            } else {
                res.status(404).json({
                    isLoggedIn: false,
                    message: `Error retrieving user account profiles.`,
                    success: false
                });
            }
            return;
        }
    };
}
