import config from '../config';
import { loginSchemas } from '../swagger/schemas/login.schemas';
import { userProfilesSchemas } from '../swagger/schemas/userProfiles.schema';

const swaggerOptions = {
    swaggerDefinition: {
        openapi: '3.0.0',
        info: {
            title: 'CBS User Service API',
            version: '1.0.0',
            description: 'A NodeJS microservice to communicate with the UREG/AuthEx endpoints',
            contact: {
                name: 'CBS Development Team',
                email: 'dev-team@yourcompany.com',
            },
        },
        servers: [
            {
                url: `http://localhost:${config.app.port}`,
                description: `${config.env} server`,
            },
        ],
        components: {
            securitySchemes: {
                apiKeyAuth: {
                    type: 'apiKey',
                    in: 'header',
                    name: 'X-API-Key',
                    description: 'API key for device authentication',
                },
            },
            schemas: {
                ...loginSchemas,
                ...userProfilesSchemas
            }
        },
        security: [
            {
                apiKeyAuth: [],
            },
        ],
    },
    apis: [
        './src/routes/**/*.ts',
        './src/controllers/**/*.ts',
        './src/docs/**/*.ts',
        './src/models/**/*.ts',
        `./src/swagger/schemas/**/*.ts`
    ],
};

export default swaggerOptions;
