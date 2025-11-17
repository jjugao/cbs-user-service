import { Request, Response, Router, NextFunction } from 'express';
import { LoginController } from '../controllers/login.controller';
import { RegistrationController } from '../controllers/registration.controller';
import { PasswordResetController } from '../controllers/password-reset.controller';
import { CommonUtils } from '../utils/common.utils';
import { UserAccountController } from '../controllers/user-account.controller';

// Extend the Request interface to include custom properties
declare global {
    namespace Express {
        interface Request {
            device?: string;
        }
    }
}

/**
 * @swagger
 * tags:
 *   - name: Authentication
 *     description: User authentication and login endpoints
 *   - name: Device
 *     description: Device-specific authentication endpoints
 */
export default class UregRoutes {
    public router: Router;
    private loginController = new LoginController();
    private registrationController = new RegistrationController();
    private userAccountController = new UserAccountController();
    private passwordResetController = new PasswordResetController();

    constructor() {
        this.router = Router();
        this.registerRoutes();
    }

    protected registerRoutes(): void {

        // Middleware that validates the ":device" parameter in the request before passing to the next handler.
        const checkDevice = (req: Request, res: Response, next: NextFunction) => {
            const device = req.device;

            if (device && !CommonUtils.isValidDeviceId(device)) {
                res.status(404).json({
                    message: `The device in the request is invalid: ${device}`
                });
                return;
            }

            next(); // Pass control to the next middleware or route handler
        };

        // Middleware that checks if the CBS_COM cookie is present before continuing the request.
        const checkCbsComCookie = (req: Request, res: Response, next: NextFunction) => {
            // Check the CBS_COM cookie from request headers.
            if (!req.cookies.CBS_COM) {
                res.status(404).json({
                    isLoggedIn: false,
                    errors: "User is not logged in please log in.",
                    success: false
                });

                return;
            } else {
                // For registration endpoints, return the USER_ALREADY_LOGGED_IN error if cookie already exists.
                if (req.path.endsWith('registration.json')) {
                    res.status(404).json({
                        errorCode: "USER_ALREADY_LOGGED_IN",
                        error: "Logged in user cannot perform this operation",
                        message: "Logged in user cannot perform this operation",
                        success: false
                    });
                }
            }

            next(); // Pass control to the next middleware or route handler
        }

        // Since middleware funtions (ie checkDevice()) can't access the req.params.device value,
        // We are store it as a custom parameter to be accessed by the middleware later.
        this.router.param('device', (req: Request, res: Response, next: NextFunction, value: string, name: string) => {
            req.device = value;
            next();
        });

        /**
         *     requestBody:
         *       required: true
         *       content:
         *         application/json:
         *           schema:
         *             $ref: '#/components/schemas/LoginRequest'
         *     responses:
         *       200:
         *         description: Login successful
         *         content:
         *           application/json:
         *             schema:
         *               $ref: '#/components/schemas/LoginResponse'
         *       400:
         *         description: Bad request - missing or invalid parameters
         *         content:
         *           application/json:
         *             schema:
         *               $ref: '#/components/schemas/ErrorResponse'
         *       401:
         *         description: Unauthorized - invalid credentials
         *         content:
         *           application/json:
         *             schema:
         *               $ref: '#/components/schemas/ErrorResponse'
         *       404:
         *         description: Device not found or invalid
         *         content:
         *           application/json:
         *             schema:
         *               $ref: '#/components/schemas/ErrorResponse'
         *       405:
         *         description: Method not allowed
         *         content:
         *           application/json:
         *             schema:
         *               $ref: '#/components/schemas/ErrorResponse'
         *       500:
         *         description: Internal server error
         *         content:
         *           application/json:
         *             schema:
         *               $ref: '#/components/schemas/ErrorResponse'
         */
        this.router.post('/v2.1/:device/auth/login.json', checkDevice, this.loginController.handleLogin);
        // Middleware to handle non-POST methods (405 Method Not Allowed).
        this.router.use('/v2.1/:device/auth/login.json', (req: Request, res: Response) => {
            // If the request reached this middleware,
            // it means no specific handler for the method was found.
            res.status(405).send('Method Not Allowed');
        });

        /**
         * @swagger
         * /apps-api/v3.0/{device}/login/status.json:
         *   post:
         *     summary: Check login status
         *     tags: [Authentication, Device]
         *     description: Validate JWT token and return user login status for the specified device
         *     operationId: getLoginStatus
         *     parameters:
         *       - in: path
         *         name: device
         *         required: true
         *         schema:
         *           type: string
         *         description: Device identifier
         *     requestBody:
         *       required: true
         *       content:
         *         application/json:
         *           schema:
         *             $ref: '#/components/schemas/LoginStatusRequest'
         *     responses:
         *       200:
         *         description: Token validation successful
         *         content:
         *           application/json:
         *             schema:
         *               $ref: '#/components/schemas/LoginStatusResponse'
         *       400:
         *         description: Bad request - missing or invalid token
         *         content:
         *           application/json:
         *             schema:
         *               $ref: '#/components/schemas/ErrorResponse'
         *       401:
         *         description: Unauthorized - invalid or expired token
         *         content:
         *           application/json:
         *             schema:
         *               $ref: '#/components/schemas/ErrorResponse'
         *       404:
         *         description: Device not found or invalid
         *         content:
         *           application/json:
         *             schema:
         *               $ref: '#/components/schemas/ErrorResponse'
         *       405:
         *         description: Method not allowed
         *         content:
         *           application/json:
         *             schema:
         *               $ref: '#/components/schemas/ErrorResponse'
         *       500:
         *         description: Internal server error
         *         content:
         *           application/json:
         *             schema:
         *               $ref: '#/components/schemas/ErrorResponse'
         */
        this.router.post('/v3.0/:device/login/status.json', checkDevice, checkCbsComCookie, this.loginController.getLoginStatus);
        this.router.use('/v3.0/:device/login/status.json', (req: Request, res: Response) => {
            res.status(405).send('Method Not Allowed');
        });

        // User registration route
        this.router.post('/v3.1/:device/useraccount/registration.json', checkDevice, this.registrationController.handleRegistration);
        this.router.use('/v3.1/:device/useraccount/registration.json', (req: Request, res: Response) => {
            res.status(405).send('Method Not Allowed');
        });

        // Device activation route (primarily for Roku devices)
        this.router.post('/v3.1/:device/useraccount/activate-registration.json', checkDevice, this.registrationController.handleRegistrationWithDeviceActivation);
        this.router.use('/v3.1/:device/useraccount/activate-registration.json', (req: Request, res: Response) => {
            res.status(405).send('Method Not Allowed');
        });

        // Password reset request route
        this.router.post('/v2.0/:device/useraccount/password/reset/request.json', checkDevice, this.passwordResetController.handlePasswordResetRequest);
        this.router.use('/v2.0/:device/useraccount/password/reset/request.json', (req: Request, res: Response) => {
            res.status(405).send('Method Not Allowed');
        });


        this.router.get('/v2.0/:device/user/account/profiles.json', checkDevice, checkCbsComCookie, this.userAccountController.getUserAccountProfile);
        this.router.use('/v2.0/:device/user/account/profiles.json', (req: Request, res: Response) => {
            res.status(405).send('Method Not Allowed');
        });
    }
}
