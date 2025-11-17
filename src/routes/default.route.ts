import { Request, Response, Router } from 'express';
import logger from '../utils/logger'

/**
 * @swagger
 * tags:
 *   - name: General
 *     description: General API endpoints
 *   - name: Health
 *     description: Health check endpoints
 */
export default class DefaultRoutes {
    public router: Router;

    constructor() {
        this.router = Router();
        this.registerRoutes();
    }

    protected registerRoutes(): void {
        /**
         * @swagger
         * /:
         *   get:
         *     summary: Welcome message
         *     tags: [General]
         *     description: Returns a welcome message for the CBS User Microservice
         *     responses:
         *       200:
         *         description: Successful response with welcome message
         *         content:
         *           application/json:
         *             schema:
         *               type: object
         *               properties:
         *                 message:
         *                   type: string
         *                   example: "Hello from the new CBS.com user microservice!"
         */
        // Welcome page.
        this.router.get('/', (req: Request, res: Response) => {
            res.json({ message: 'Hello from the new CBS.com user microservice!' });
        });

        /**
         * @swagger
         * /health:
         *   get:
         *     summary: Health check endpoint
         *     tags: [Health]
         *     description: Endpoint reporting if the application is active unless a critical failure occurs.
         *     responses:
         *       200:
         *         description: Service is healthy
         *         content:
         *           application/json:
         *             schema:
         *               type: object
         *               properties:
         *                 message:
         *                   type: string
         *                   example: "Service is healthy."
         */
        // Health check endpoint.
        this.router.get('/health', (req: Request, res: Response) => {
            logger.info(`Service is healthy.`);

            res.status(200).json({
                message: `Service is healthy.`
            });
        });

        /**
         * @swagger
         * /ready:
         *   get:
         *     summary: Readiness probe endpoint
         *     tags: [Health]
         *     description: Kubernetes readiness probe — returns 200 if service is configured and ready to receive traffic, 503 if required environment variables are missing.
         *     responses:
         *       200:
         *         description: Service is ready
         *         content:
         *           application/json:
         *             schema:
         *               type: object
         *               properties:
         *                 status:
         *                   type: string
         *                   example: "OK"
         *                 message:
         *                   type: string
         *                   example: "Service is ready to serve traffic"
         *                 timestamp:
         *                   type: string
         *                   format: date-time
         *       503:
         *         description: Service unavailable — missing configuration
         *         content:
         *           application/json:
         *             schema:
         *               type: object
         *               properties:
         *                 status:
         *                   type: string
         *                   example: "Service Unavailable"
         *                 message:
         *                   type: string
         *                   example: "Required environment variables not configured"
         *                 missing:
         *                   type: array
         *                   items:
         *                     type: string
         */
        this.router.get('/ready', (req: Request, res: Response): void => {
            const requiredEnvVars = [
                'UREG_API_AUTH_KEY',
                'UREG_API_BASE_URL',
                'UREG_APP_MPID',
                'CBSCOM_COOKIE_KEY'
            ];

            const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

            if (missingEnvVars.length > 0) {
                logger.warn(`Readiness check failed: missing env vars`, { missing: missingEnvVars });
                res.status(503).json({
                    status: 'Service Unavailable',
                    message: 'Required environment variables not configured',
                    missing: missingEnvVars
                });
                return; // ← Explicit void return
            }

            logger.info(`Service is ready to serve traffic.`);
            res.status(200).json({
                status: 'OK',
                message: 'Service is ready to serve traffic',
                timestamp: new Date().toISOString()
            });
            // ← No return needed, but if you want: return;
        });


        /**
         * @swagger
         * /{path}:
         *   get:
         *     summary: Handle invalid routes
         *     tags: [General]
         *     description: Returns a 404 error for any unmatched routes
         *     parameters:
         *       - in: path
         *         name: path
         *         required: true
         *         schema:
         *           type: string
         *         description: Any invalid route path
         *     responses:
         *       404:
         *         description: Invalid route
         *         content:
         *           application/json:
         *             schema:
         *               type: object
         *               properties:
         *                 message:
         *                   type: string
         *                   example: "Invalid route /nonexistent"
         */
        // Handles unmatched routes.
        this.router.use((req: Request, res: Response) => {
            logger.warn(`${ req.originalUrl } is an invalid route.`);

            res.status(404).json({
                message: `Invalid route ${ req.originalUrl }`
            });
        });
    }
}
