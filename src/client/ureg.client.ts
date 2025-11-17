import axios, { AxiosResponse } from 'axios';
import config from '../config';
import logger from '../utils/logger';
import {
    AuthenticationError,
    ValidationError,
    NetworkError
} from '../errors';

// Create an instance of axios using UREG default configuration.
const apiClient = axios.create({
    baseURL: config.ureg?.base_url,
    headers: {
        'Content-Type': 'application/json',
        'authKey': config.ureg?.auth_key
    }
});

/**
 * Use Response Interceptors for Global Error Handling
 *
 * UREG Error messages: https://paramount.atlassian.net/wiki/spaces/CBSSports/pages/27494975/Sporty+API+Client+Documentation#Error-Responses
 */
apiClient.interceptors.response.use(
    response => response, // Pass through successful responses
    error => {
        // This function will be called for any error
        if (error.response) {
            // @todo Handle specific status codes.
            /*
                if (error.response.status === 567) {
                    doSomethingHere();
                    throw new MyCustomError('The error message goes here')
                }
             */

            // Log or display other server-side (API) errors
            let msg = error.response.data;
            const path = error.response.config?.url;

            // Handle error type based on structure of response.
            if ((msg = error.response.data.authentication?.message)
                || (msg = error.response.data.authentication?.errorMessage)) {
                throw new AuthenticationError(msg, path);
            } else if (msg = error.response.data.error?.message) {
                throw new ValidationError(msg, path, error.response.data.error);
            } else {
                // Generic error
                throw msg;
            }

        } else if (error.request) {
            // Handle network errors
            throw new NetworkError('Network Error', error.config.url);

        } else {
            // Handle other errors
            logger.error('General Error:', error.message);
        }
        return Promise.reject(error); // Re-throw the error so subsequent .catch() blocks can still handle it
    }
);

// Define a generic API function.
export const apiRequest = async <T>(url: string, method: 'GET' | 'POST' | 'PUT' | 'DELETE', data?: any): Promise<T> => {
    const response: AxiosResponse<T> = await apiClient({
        method,
        url,
        data,
    });
    return response.data;
};
