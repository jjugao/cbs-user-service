/**
 * Enums in Typescript is not recommended by the community so this implementation may be replaced.
 * For reference: https://dev.to/ivanzm123/dont-use-enums-in-typescript-they-are-very-dangerous-57bh
 */


/**
 * Represents identifiers of different devices.
 */
export enum DeviceId {
    /* Android Device Family */
    AndroidPhone = 'androidphone',
    AndroidTablet = 'androidtablet',
    AndroidTv = 'androidtv',

    /* Apple Device Family */
    AppleTV = 'appletv',
    AppleTVTvOS = 'appletvtvos',
    Ipad = 'ipad',
    Iphone = 'iphone',

    /* Roku Device Family */
    Roku = 'roku'
}

/**
 * User status
 */
export enum UserStatusTypes {
    ANONYMOUS,
    REGISTERED,
    SUBSCRIBER,
    EX_SUBSCRIBER,
    MVPD_AUTHZ
}

/**
 * Based of enum from cbs-api:
 * https://github.com/cbsdigital-tve/cbs-api/blob/migrationtest/src/main/java/com/cbs/api/data/ParentalControlRestriction.java#L435-L444
 */
export enum ParentControlGroup {
    NONE = 'NONE',
    ALL_KIDS = 'ALL_KIDS',
    YOUNGER_KIDS = 'YOUNGER_KIDS',
    OLDER_KIDS = 'OLDER_KIDS',
    PRE_TEENS = 'PRE_TEENS',
    TEENS = 'TEENS',
    ADULT = 'ADULT',
    ALL = 'ALL',
}

export enum RestrictionLevel {
    TV_Y = 'TV-Y',
    G = 'G',
    TV_Y7 = 'TV-Y7',
    TV_Y7_FV = 'TV-Y7-FV',
    TV_G = 'TV-G',
    TV_PG = 'TV-PG',
    PG = 'PG',
    PG_13 = 'PG-13',
    TV_14 = 'TV-14',
    R = 'R',
    TV_MA = 'TV-MA',
    NC_17 = 'NC-17',
    UR = 'UR',
    NR = 'NR',
}

export enum UserRole {
    USER = 'USER',
    CUSTOMER_SERVICE = 'CUSTOMER_SERVICE',
    ADMIN = 'ADMIN',
    MARKETING = 'MARKETING',
    CS_READONLY = 'CS_READONLY',
    CUSTOMER_SERVICE_MANAGER = 'CUSTOMER_SERVICE_MANAGER',
}

/**
 * List of ParentControlRestrictions based of cbs-api:
 * https://github.com/cbsdigital-tve/cbs-api/blob/migrationtest/src/main/java/com/cbs/api/data/ParentalControlRestriction.java#L74-L93
 */
export enum ParentControlRestrictions {
    NONE = ParentControlGroup.NONE,
    TV_Y = RestrictionLevel.TV_Y,
    G = RestrictionLevel.G,
    ALL_KIDS = ParentControlGroup.ALL_KIDS,
    TV_Y7 = RestrictionLevel.TV_Y7,
    TV_Y7_FV = RestrictionLevel.TV_Y7_FV,
    TV_G = RestrictionLevel.TV_G,
    TV_PG = RestrictionLevel.TV_PG,
    PG = RestrictionLevel.PG,
    OLDER_KIDS = ParentControlGroup.OLDER_KIDS,
    PG_13 = RestrictionLevel.PG_13,
    TV_14 = RestrictionLevel.TV_14,
    TEENS = ParentControlGroup.TEENS,
    R = RestrictionLevel.R,
    TV_MA = RestrictionLevel.TV_MA,
    NC_17 = RestrictionLevel.NC_17,
    UR = RestrictionLevel.UR,
    NR = RestrictionLevel.NR,
    ADULT = ParentControlGroup.ADULT,
    ALL = ParentControlGroup.ALL,
}

/**
 * List of Genders to map UREG API response to CBS API payload gender values.
 */
export enum Gender {
    M = 'MALE',
    F = 'FEMALE',
    O = 'OTHER',
    P = 'PREFER NOT TO SAY'
}

// Helps prevent build error (TS7053) from using strings to map keys. Since gender values are strings coming from API response.
// See https://futurestud.io/tutorials/typescript-using-a-string-as-enum-key#usingastringtoaccessenumvaluesintypescript
export type GenderKey = keyof typeof Gender;


/**
 * Type for validation error codes
 */
export enum RegistrationValidationErrors {
    TOOYOUNG = 'TOOYOUNG',
    EMAILALREADYEXISTS = 'EMAILALREADYEXISTS',
    INVALID = 'INVALID',
    REQUIRED = 'REQUIRED'
}

/**
 * Type for device activation validation error codes
 */
export enum DeviceActivationValidationErrors {
    EMAILALREADYEXISTS = 'EMAILALREADYEXISTS',
    INVALID = 'INVALID',
    REQUIRED = 'REQUIRED',
    AUTHENTICATION_FAILED = 'AUTHENTICATION_FAILED'
}
