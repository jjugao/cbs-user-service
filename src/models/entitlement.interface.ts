export interface PackageInfo {
    packageId: number;
    packageCode: string;
    packageSource: string;
    packageStatus: string;
    vendorCode: string | null;
    productCode: string | null;
    searchKey: string;
    adFree: boolean;
}

export interface ProductInfo {
    productName: string;
    planType: string;
    billingCadence: string;
}

export interface AddOn {
    // Define properties based on actual usage when available
    [key: string]: any;
}

export interface Entitlement {
    packageInfo: PackageInfo;
    addOns: string[];
    multiPackageTracking: string;
    productInfo: ProductInfo | null;
}

/**
 * Creates a default Entitlement object
 */
export function createEntitlementObj(initialValues?: Partial<Entitlement>): Entitlement {
    const defaultEntitlement: Entitlement = {
        packageInfo: {
            packageId: 14,
            packageCode: "NEW_FREE_PACKAGE",
            packageSource: "cbscomp",
            packageStatus: "ACTIVE",
            vendorCode: null,
            productCode: null,
            searchKey: "",
            adFree: false
        },
        addOns: [],
        multiPackageTracking: "cbscomp:null",
        productInfo: null
    };

    return { ...defaultEntitlement, ...initialValues };
}
