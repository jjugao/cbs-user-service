import express from 'express';
import config from './config';
import UregRoutes from './routes/ureg.route'
import DefaultRoutes from './routes/default.route';
import swaggerOptions from './config/swagger';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const app = express();
const cookieParser = require('cookie-parser');
const port = config.app.port;
const uregRoutes = new UregRoutes();
const defaultRoutes = new DefaultRoutes();
// Initialize Swagger
const swaggerSpec = swaggerJsdoc(swaggerOptions);

app
  // Enable parsing of x-www-form-urlencoded request bodies.
  // `extended: true` allows for rich objects and arrays to be encoded into the URL-encoded format.
  .use(express.urlencoded({ extended: true }))
  .use(cookieParser())
  .use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
  .use('/api/docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  })
  .use('/apps-api', uregRoutes.router)
  .use('/', defaultRoutes.router)
  .listen(port, () => {
    console.log(`The cbs-user-service microservice is running on port ${port}`);
  });
