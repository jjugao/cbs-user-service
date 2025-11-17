export interface PackageStatusItem {
    [key: string]: any;
}

export interface PackageStatus {
    'subscriberPackage': PackageStatusItem[],
    'exsubscriberPackage': PackageStatusItem[],
    'tveSubscriberPackage': PackageStatusItem[],
    'subscriberTrialPackage': PackageStatusItem[],
    'suspendedPackage': PackageStatusItem[]
}

const defaultPackageStatus = {
    'subscriberPackage': [],
    'exsubscriberPackage': [],
    'tveSubscriberPackage': [],
    'subscriberTrialPackage': [],
    'suspendedPackage': []
} as PackageStatus

/**
 * Creates a Package Status object with defaults
 *
 * @param initialValues
 */
export function createPackageStatusObj(initialValues?: Partial<PackageStatus>): PackageStatus {
    return { ...defaultPackageStatus, ...initialValues };
}
