import { apiRequest } from '../client/ureg.client'
import {
    Status,
    createStatusObj,
    UregUserRequest,
    Profile,
    createProfileObj,
    User,
    UserStatus,
    createUserStatusObj,
    UregAuthUserResponse
} from '../models';
import { CommonUtils } from '../utils/common.utils';
import {
    Gender,
    GenderKey,
    UserStatusTypes
} from '../types/enums';
import { Cacheable } from "../decorators/cachable.decorator";

export class UserAccountService {

    @Cacheable(86400) // Cache for 1 day
    private async getCachedAuthUserResponse(user: UregUserRequest): Promise<UregAuthUserResponse> {
        return await apiRequest<UregAuthUserResponse>('/auth/user/', 'POST', user);
    }

    public async loginUser(user: UregUserRequest): Promise<User> {
        const response =  await apiRequest<UregAuthUserResponse>('/auth/user/', 'POST', user);

        return this.parseLogin(response);
    }

    public async getLoginStatus(user: UregUserRequest): Promise<Status> {
        const response: UregAuthUserResponse = await this.getCachedAuthUserResponse(user);

        return this.parseStatus(response);
    }

    public async getUserProfiles(user: UregUserRequest): Promise<Profile> {
        const response: UregAuthUserResponse = await this.getCachedAuthUserResponse(user);

        return this.parseProfile(response);
    }

    /*
     * Parse the user data from UREG response and create user profile object.
     *
     * @param response
     * @private
     */
    private parseProfile(response: UregAuthUserResponse): Profile {
        const userDetails: any = response.authentication?.userDetails;

        return createProfileObj(
            {
                name: userDetails.firstName,
                id: userDetails.custId,
                userId: userDetails.custId,
            } as Profile
        )
    }

    /**
     * Parse the login data from the UREG response.
     *
     * @param response
     * @private
     */
    private parseLogin(response: UregAuthUserResponse): User {
        const userDetails: any = response.authentication?.userDetails;

        return {
            success: true,
            userId: userDetails.custId
        } as User
    }

    /**
     * Parse the login status from the UREG response.
     *
     * @param response
     * @private
     */
    private parseStatus(response: UregAuthUserResponse): Status {
        // Create a profile object from the response.
        const profile:Profile = this.parseProfile(response);
        const userDetails: any = response.authentication?.userDetails;

        // Since Gender enum uses constants for keys, using the GenderKey type avoids a build error (TS7053)
        // instead of directly using strings (that come from the response values) to map to Gender enum.
        const genderKey: GenderKey = userDetails.gender;

        return createStatusObj(
            {
                activeProfile: profile,
                ageGroup: CommonUtils.getAgeGroup(userDetails.birthDate),
                firstName:  userDetails.firstName,
                lastName:  userDetails.lastName,
                email: userDetails.emailAddress,
                gender: Gender[genderKey],
                sha256EmailHash: CommonUtils.hashSHA256(userDetails.emailAddress),
                maskedEmail: CommonUtils.maskEmail(userDetails.emailAddress),
                userId: userDetails.custId,
                accountProfiles: [ profile ]
            } as Status
        )
    }


    /**
     * Determines the type of account of the user.
     *
     * @public
     */
    public getUserStatus(): UserStatus {
        // @todo Need to complete business logic to determine if the user account
        // ... is a regular CBS account (UserStatus.REGISTERED)
        // ... or bound to MVPD (UserStatus.MVPD_AUTHZ)
        return createUserStatusObj(UserStatusTypes.REGISTERED);
    }

}
