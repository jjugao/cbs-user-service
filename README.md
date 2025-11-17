# CBS USER SERVICE

## cbs-user-service
A NodeJS microservice to communicate with the UREG/AuthEx endpoints

## Environment variables
Environment variables are essential for securely storing sensitive information, such as API keys or database credentials, outside of your codebase. This practice enhances security and simplifies the process of switching configurations between development, testing, and production environments.

To manage the environment variables, copy the `env.template` in the same root folder of the project.
Replace the `~` with the correct values for the environment.
For example:
```
NODE_ENV=local
PORT=3000
```
When adding more environment variables, make sure you update the template, `env.template` as well as the `config.ts` file to encapsulate the access (and add validation) for all environment variables.

To access the environment variables, import the `config.ts` file:
```
import config from './config';
```
... or only import the variable you need:
```
import { env } from './config';
```
Afterwards, you can access the configuration in your code:
```
console.log(`You are running this application in the ${config.env} environment.`);
```

## Jest
Jest is used as a testing framework and all the Jest tests are stored under `src/__test__`.  Jest is set up to ensure that new code does not disrupt current works by blocking image builds when tests fails.  This logic is included within the Dockerfile with the snippet below:

```
# Run Jest tests
# The '|| exit 1' ensures that the build fails if tests do not pass
RUN npm test || exit 1
```

## Logging
This microservice uses the Winston library for logging. See https://github.com/winstonjs/winston
It uses "transports" as storage devices for the log entries.
Currently, a custom logger is configured in a utility module, `src/utls/logger.ts` to use the `Console` transport because it sends  messages to `stdout` and `stderr` that is desirable for tools like Argo (a Continuous Delivery (CD) service).

To add logging to your code, import the __logger__ module:
`import logger from './utils/logger';`

You can then make log entries in your code, like:
```
// info: test message my string {}
logger.log('info', 'test message %s', 'my string');

// info: test message 123 {}
logger.info('test message %d', 123);

// info: test message first second {number: 123}
logger.info('test message %s, %s', 'first', 'second', { number: 123 });
```

Other log levels are `fatal`, `error`, `warn`, `info`, and `debug`. For example, 
```
logger.info('This is an INFO level message');
logger.debug('This is a DEBUG level message');
logger.error('This is an ERROR level message');
logger.warn('This is a WARN level message');
```

_todo_: Create environment-specific variables using `.env` file to set production 
logging to `error` and lower environments to `debug`.

## Postman
For testing the Staging UREG endpoints, you can import the postman/ureg.postman_collection.json and it will contain the 
API endpoints for:
* Create User : uses `/sporty-api/user/details` to submits the necessary JSON for registering or creating a user to UREG
* Login : uses `/sporty-api/auth/user` to authenticate a UREG user using email address and password.
* Get User Details: uses `/sporty-api/auth/user` to post a `custId` (UREG customer ID) value to retrieve user information.
* Forgot Password: uses `/sporty-api/messaging/forgotPassword` to submit an email address to start the flow for users that forget their password.

## Local Development setup

### Step-by-Step Guide to Building a Docker Image and Running It Locally
1. **Building the Docker Image**  
   Before you can run your microservice, you need to build the application image. Open your terminal and execute the following command. For more detailed information about specific check warnings, we are passing the `--debug` flag:
   ```bash
    docker --debug build -t cbs-user-service .
   ```
    Confirm the image was built by running `docker images`

2. **Running the Docker Image**  
   Once you have verified that the image exists, you can proceed to run it with the following command:
   ```bash
   docker run -p 3000:3000 cbs-user-service
   ```

4. **Verify the application is running**
   To verify that your microservice is running correctly locally and is healthy, you can check the health check endpoint. Use the following command in your terminal:
   ```bash
   curl -IL localhost:3001/health
   ```
   - This command will send a request to the health check route of your microservice. You can also use a web browser and enter the URL `http://localhost:3001/health`. If everything is working well, you should see a response that displays:
   ```
   Service is healthy
   ```
   - This confirms that your microservice is operating correctly and ready to handle requests.

