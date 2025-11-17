import { UserStatusTypes } from "../types/enums";
import { CommonUtils } from "../utils/common.utils";

export interface UserStatus {
    type: UserStatusTypes;
    description: string;
}

/**
 * Creates a Package Status object using the statusType
 *
 * @param initialValues
 */
export function createUserStatusObj(statusType: UserStatusTypes = UserStatusTypes.ANONYMOUS): UserStatus {
    return {
        'type': statusType,
        'description': CommonUtils.getEnumKeyByEnumValue(UserStatusTypes, statusType)
    };
}
