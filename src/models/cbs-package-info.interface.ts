import { AddOn } from './entitlement.interface';

export interface CbsPackageInfo {
    cbsPackageId: number;
    productCode: string;
    productTags: string[];
    productName: string;
    tier: number;
    planType: string;
    billingCadence: string;
    packageCode: string;
    packageStatus: string;
    endDate: number;
    createdDate: number;
    packageHoldingState: string;
    isAdFree: boolean;
    isFullAdLoad: boolean;
    packageSource: string;
    billingVendorProductCode: string;
    vendorSkuFamily: string;
    addOns: AddOn[];
    vendorCode: string;
    subscriptionCountry: string;
}

/**
 * Creates a default CbsPackageInfo object
 */
export function createCbsPackageInfoObj(initialValues?: Partial<CbsPackageInfo>): CbsPackageInfo {
    const defaultCbsPackageInfo: CbsPackageInfo = {
        cbsPackageId: 0,
        productCode: "",
        productTags: [],
        productName: "",
        tier: 0,
        planType: "standard",
        billingCadence: "monthly",
        packageCode: "",
        packageStatus: "ACTIVE",
        endDate: 0,
        createdDate: 0,
        packageHoldingState: "OK",
        isAdFree: false,
        isFullAdLoad: true,
        packageSource: "",
        billingVendorProductCode: "",
        vendorSkuFamily: "",
        addOns: [] as AddOn[],
        vendorCode: "",
        subscriptionCountry: "US"
    };

    return { ...defaultCbsPackageInfo, ...initialValues };
}
