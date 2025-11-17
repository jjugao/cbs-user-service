import { Request, Response } from 'express';
import { AuthenticationService } from '../services/authentication.service';
import { UserAccountService } from '../services/user-account.service';
import { UregUserRequest } from '../models';
import { CustomError } from '../errors';

/**
 *     LoginStatusRequest:
 *       type: object
 *       required: [userId]
 *       properties:
 *         userId:
 *           type: string
 *           example: "507f1f77bcf86cd799439011"
 *
 *     LoginResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *         token:
 *           type: string
 *         user:
 *           type: object
 *           properties:
 *             id:
 *               type: string
 *             email:
 *               type: string
 *             firstName:
 *               type: string
 *             lastName:
 *               type: string
 *         message:
 *           type: string
 *
 *     LoginStatusResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *         userId:
 *           type: string
 *         isAuthenticated:
 *           type: boolean
 *         user:
 *           type: object
 *         packageStatus:
 *           $ref: '#/components/schemas/UserStatus'
 *         message:
 *           type: string
 *         bundleStatusTracking:
 *           type: string
 *         entitlement:
 *           type: string
 *         isMVPDGhostAccount:
 *           type: boolean
 *         nflLTSOptIn:
 *           type: string
 *         nflLTSOptInTime:
 *           type: integer
 *         nflOptIn:
 *           type: string
 *         optIn:
 *           type: boolean
 *         packageStatusTracking:
 *           type: string
 *         parentalControl:
 *           type: string
 *         parentalControlLivetvPinEnabled:
 *           type: boolean
 *         parentalControlPIN:
 *           type: string
 *         ppid:
 *           type: string
 *         requirePinSwitchProfileEnabled:
 *           type: boolean
 *
 *     UserStatus:
 *       type: object
 *       properties:
 *         type:
 *           type: string
 *           enum: [REGISTERED, MVPD_AUTHZ]
 *         description:
 *           type: string
 *
 *     ErrorResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *         error:
 *           type: object
 */

/**
 * @swagger
 * tags:
 *   - name: Authentication
 *     description: User authentication endpoints
 */

export class LoginController {
    private authService: AuthenticationService;
    private userAccountService: UserAccountService;

    constructor() {
        this.authService = new AuthenticationService();
        this.userAccountService = new UserAccountService();
    }

    /**
     * @swagger
     * /apps-api/v2.1/{device}/auth/login.json:
     *   post:
     *     summary: Authenticate user login
     *     description: CBS_COM Cookie Required with associated authenticated user
     *     tags: [Authentication]
     *     parameters:
     *       - in: path
     *         name: device
     *         required: true
     *         schema:
     *           type: string
     *     requestBody:
     *       required: true
     *       content:
     *         application/x-www-form-urlencoded:
     *           schema:
     *             type: object
     *             required:
     *               - j_username
     *               - j_password
     *             properties:
     *               j_username:
     *                 type: string
     *                 description: User email address
     *                 example: "user@example.com"
     *               j_password:
     *                 type: string
     *                 description: User password
     *                 example: "password123"
     *     responses:
     *       200:
     *         description: Login successful
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/LoginResponse'
     *       400:
     *         description: Bad request
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/ErrorResponse'
     *       401:
     *         description: Unauthorized
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/ErrorResponse'
     *       404:
     *         description: User not found
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/ErrorResponse'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/ErrorResponse'
     */

    /**
     * Handler for logging in user.
     *
     * @param req
     * @param res
     */
    public handleLogin = async (req: Request, res: Response): Promise<void> => {
        try {
            // Extract data from the request body
            const { j_username, j_password  } = req.body;
            const status = await this.userAccountService.loginUser({
                emailAddress: j_username,
                password: j_password
            } as UregUserRequest);

            // Set the CBS_COM cookie.
            this.authService.setCbsComCookie(status, res);

            res.status(200).json(status);
        } catch (error: any) {
            if (error instanceof CustomError) {
                res.status(error.status).json({
                    error: error.serializeError()
                });
            } else {
                res.status(404).json({
                    message: `Error from attempting to login.`
                });
            }
            return;
        }
    }


    /**
     * @swagger
     * /apps-api/v3.0/{device}/login/status.json:
     *   post:
     *     summary: Get user login status
     *     tags: [Authentication]
     *     parameters:
     *       - in: path
     *         name: device
     *         required: true
     *         schema:
     *           type: string
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/LoginStatusRequest'
     *     responses:
     *       200:
     *         description: Status retrieved
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/LoginStatusResponse'
     *       400:
     *         description: Bad request
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/ErrorResponse'
     *       401:
     *         description: Unauthorized
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/ErrorResponse'
     *       404:
     *         description: User not found
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/ErrorResponse'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/ErrorResponse'
     */

    /**
     * Handler for getting the login status of user.
     *
     * @param req
     * @param res
     */
    public getLoginStatus = async (req: Request, res: Response): Promise<void> => {
        try {
            // Get (decrypt) the userId from the CBS_COM cookie.
            const userId = this.authService.getUserIdFromCbsComCookie(req);
            const status = await this.userAccountService.getLoginStatus({
                custId: userId
            } as UregUserRequest);

            // Update userStatus property.
            status.userStatus = this.userAccountService.getUserStatus();

            res.status(200).json(status);

        } catch (error: any) {
            if (error instanceof CustomError) {
                res.status(error.status).json({
                    error: error.serializeError()
                });
            } else {
                res.status(404).json({
                    isLoggedIn: false,
                    message: `Error retrieving login status.`,
                    success: false
                });
            }
            return;
        }
    }
}
