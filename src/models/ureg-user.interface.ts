/**
 * This model is used for creating objects that is used for requests to UREG /sporty-api/auth/user API.
 * This UREG endpoint is for authenticating user.
 */
export interface UregUserRequest {
    emailAddress: string;
    password: string;
    custId: string;
}

/**
 * This model is used for user details objects coming from response of UREG /auth/user API.
 */
export interface UregAuthUserResponse {
    authentication: {
        userDetails: object
    }
}

/**
 * This model is used for user details objects coming from response of UREG /user/details API.
 */
export interface UregUserDetailsResponse {
    user: {
        metaData: object
        custId: number,
        details: object
    }
}
