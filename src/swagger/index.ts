import { loginSchemas } from './schemas/login.schemas';
import { authPaths } from './paths/auth.paths';

export const swaggerConfig = {
    openapi: '3.0.0',
    info: {
        title: 'CBS Authentication API',
        version: '1.0.0',
        description: 'API for CBS user authentication'
    },
    servers: [
        {
            url: 'http://localhost:3000',
            description: 'Development server'
        }
    ],
    components: {
        schemas: loginSchemas
    },
    paths: authPaths
};