import { Profile, createProfileObj } from '../models/profile.interface';
import { UserStatus, createUserStatusObj } from '../models/user-status.interface'
import { PackageStatus, createPackageStatusObj } from './package-status.interface';
import { Entitlement, createEntitlementObj } from './entitlement.interface';
import { CbsPackageInfo } from './cbs-package-info.interface';
import { CommonUtils } from '../utils/common.utils';
import {
    ParentControlGroup,
    ParentControlRestrictions,
    RestrictionLevel,
    UserRole,
    UserStatusTypes
} from '../types/enums';

export interface Status {
    activeProfile: Profile;
    accountProfiles: Profile[];
    activeProfileTracking: string;
    ageGroup: number;
    allRatings: string;
    cbsPackageInfo: CbsPackageInfo[];
    email: string;
    errors: {};
    firstName: string;
    gender: string;
    issuesList: [],
    isLoggedIn: boolean,
    kidsProfileButton: boolean,
    lastName: string;
    maskedEmail: string;
    packageStatus: PackageStatus;
    parentalControlRestrictions: string;
    ratingGroups: object[];
    sha256EmailHash: string;
    success: boolean;
    userId: number;
    userRegistrationCountry: string;
    userRole: string;
    userStatus: UserStatus;
    // New fields for v3.0 login status response
    bundleStatusTracking: string;
    entitlement: Entitlement;
    isMVPDGhostAccount: boolean;
    nflLTSOptIn: string;
    nflLTSOptInTime: number;
    nflOptIn: string;
    optIn: boolean;
    packageStatusTracking: string;
    parentalControl: string;
    parentalControlLivetvPinEnabled: boolean;
    parentalControlPIN: string;
    ppid: string;
    requirePinSwitchProfileEnabled: boolean;
}


const defaultStatus = {
    lastName: '',
    activeProfile: createProfileObj(),
    accountProfiles: [],
    ageGroup: 0,
    errors: {},
    issuesList: [],
    maskedEmail: '',
    userStatus: createUserStatusObj(UserStatusTypes.ANONYMOUS),
    gender: '',
    sha256EmailHash: '',
    cbsPackageInfo: [] as CbsPackageInfo[],
    parentalControlRestrictions: Object.values(ParentControlRestrictions).join(),
    packageStatus: createPackageStatusObj(),
    ratingGroups: getRatingGroups(),
    success: true,
    isLoggedIn: true,
    userRegistrationCountry: 'US',
    activeProfileTracking: 'ADULT',
    userRole: UserRole.USER,
    kidsProfileButton: false,
    email: '',
    allRatings: Object.values(RestrictionLevel).join(),
    userId: 0,
    firstName: '',
    // Default values for new fields
    bundleStatusTracking: '',
    entitlement: createEntitlementObj(),
    isMVPDGhostAccount: false,
    nflLTSOptIn: 'false',
    nflLTSOptInTime: 0,
    nflOptIn: 'false',
    optIn: false,
    packageStatusTracking: '',
    parentalControl: 'allowed',
    parentalControlLivetvPinEnabled: false,
    parentalControlPIN: 'false',
    ppid: '',
    requirePinSwitchProfileEnabled: false,
} as Status

/**
 * Creates a Status object with defaults
 *
 * @param initialValues
 */
export function createStatusObj(initialValues?: Partial<Status>): Status {
    return { ...defaultStatus, ...initialValues };
}

function getRatingGroups(): object[] {
    const levels: string[] =  Object.values(RestrictionLevel);
    const levelsStr: string = levels.join();

    return [
        {
            code: ParentControlGroup.NONE,
            ratings: ""
        },{
            code: ParentControlGroup.ALL_KIDS,
            ratings: [RestrictionLevel.TV_Y, RestrictionLevel.G].join()
        },{
            code: ParentControlGroup.OLDER_KIDS,
            ratings: CommonUtils.removeItemsFromArray(levels, ['PG-13','TV-14','R','TV-MA','NC-17','UR','NR']).join(),
        },{
            code: ParentControlGroup.TEENS,
            ratings: CommonUtils.removeItemsFromArray(levels, ['R','TV-MA','NC-17','UR','NR']).join(),
        },{
            code: ParentControlGroup.ADULT,
            ratings: levelsStr,
        },{
            code: ParentControlGroup.ALL,
            ratings: levelsStr,
        }
    ];
}
