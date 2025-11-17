export interface Profile {
    id: number;
    userId: number;
    name: string;
    locale: string;
    profilePic: string;
    profilePicPath?: string | null;
    isMasterProfile: boolean;
    profileType: string;
    orderId?: number | null;
    screenTimeLimitSeconds: number;
    screenTimeLimitEnabled: boolean;
    isDeleted: boolean;
    isLocked: boolean;
    referenceProfileId: number;
}

const defaultProfile = {
    id: 0,
    userId: 0,
    name: '',
    locale: 'en-us',
    profilePic: 'default',
    profilePicPath: null,
    isMasterProfile: true,
    profileType: 'ADULT',
    orderId: null,
    screenTimeLimitSeconds: 12600,
    screenTimeLimitEnabled: false,
    isDeleted: false,
    isLocked: false,
    referenceProfileId: 0,
} as Profile

/**
 * Creates a Profile object with defaults
 *
 * @param initialValues
 */
export function createProfileObj(initialValues?: Partial<Profile>): Profile {
    return { ...defaultProfile, ...initialValues };
}
