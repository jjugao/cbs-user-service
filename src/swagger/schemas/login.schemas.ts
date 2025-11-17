export const loginSchemas = {
    LoginRequest: {
        type: 'object',
        properties: {
            j_username: {
                type: 'string',
                example: 'user@example.com'
            },
            j_password: {
                type: 'string',
                example: 'password123'
            }
        },
        required: ['j_username', 'j_password']
    },

    LoginResponse: {
        type: 'object',
        example: {
            lastName: 'Doe',
            activeProfile: {
                id: 12345,
                userId: 67890,
                name: 'John',
                locale: 'en-US',
                profilePic: 'default.jpg',
                profilePicPath: null,
                isMasterProfile: true,
                profileType: 'ADULT',
                orderId: null,
                screenTimeLimitSeconds: 0,
                screenTimeLimitEnabled: false,
                isDeleted: false,
                isLocked: false,
                referenceProfileId: 0
            },
            userStatus: {
                type: 1,
                description: 'Active User'
            },
            gender: 'M',
            sha256EmailHash: 'abc123...',
            cbsPackageInfo: [],
            parentalControlRestrictions: '',
            packageStatus: {
                subscriberPackage: [],
                exsubscriberPackage: [],
                tveSubscriberPackage: [],
                subscriberTrialPackage: [],
                suspendedPackage: []
            },
            nflLTSOptInTime: 0,
            parentalControlPIN: null,
            touVersion: null,
            maskedEmail: 'u***@example.com',
            nflLTSOptIn: false,
            userEvents: null,
            kidsProfileButton: true,
            email: 'user@example.com',
            allRatings: 'G,PG,PG-13,R,NC-17',
            touDate: null,
            parentalControl: false,
            optIn: true,
            entitlement: {
                packageInfo: {
                    packageId: null,
                    packageCode: '',
                    packageSource: '',
                    packageStatus: '',
                    vendorCode: null,
                    productCode: null,
                    searchKey: '',
                    adFree: false
                },
                addOns: [],
                multiPackageTracking: '',
                productInfo: null
            },
            isMVPDGhostAccount: false,
            ageGroup: 3,
            userId: 67890,
            activeProfileTracking: '',
            ppid: 'PPID123456',
            firstName: 'John',
            nflOptIn: '',
            ratingGroups: [
                { code: 'US', ratings: 'G,PG,PG-13,R,NC-17' },
                { code: 'CA', ratings: 'G,PG,PG-13,R,NC-17' },
                { code: 'UK', ratings: 'U,PG,12,15,18' },
                { code: 'AU', ratings: 'G,PG,M,MA,R' },
                { code: 'DE', ratings: 'FSK 0,FSK 6,FSK 12,FSK 16,FSK 18' },
                { code: 'FR', ratings: 'TP,-10,-12,-16,-18' }
            ],
            success: true,
            parentalControlLivetvPinEnabled: false,
            issuesList: [],
            accountProfiles: [
                {
                    id: 12345,
                    userId: 67890,
                    name: 'John',
                    locale: 'en-US',
                    profilePic: 'default.jpg',
                    profilePicPath: null,
                    isMasterProfile: true,
                    profileType: 'ADULT',
                    orderId: null,
                    screenTimeLimitSeconds: 0,
                    screenTimeLimitEnabled: false,
                    isDeleted: false,
                    isLocked: false,
                    referenceProfileId: 0
                }
            ],
            isLoggedIn: true,
            bundleStatusTracking: '',
            packageStatusTracking: '',
            userRole: 'USER',
            requirePinSwitchProfileEnabled: false,
            userRegistrationCountry: 'US'
        }
    },

    LoginStatusRequest: {
        type: 'object',
        required: ['userId'],
        properties: {
            userId: {
                type: 'string',
                example: '507f1f77bcf86cd799439011'
            }
        }
    },

    LoginStatusResponse: {
        type: 'object',
        properties: {
            success: {
                type: 'boolean'
            },
            userId: {
                type: 'string'
            },
            isAuthenticated: {
                type: 'boolean'
            },
            user: {
                type: 'object'
            },
            packageStatus: {
                $ref: '#/components/schemas/PackageStatus'
            },
            message: {
                type: 'string'
            },
            bundleStatusTracking: {
                type: 'string',
                description: 'Bundle status tracking for subscription'
            },
            entitlement: {
                type: 'object',
                description: 'User entitlement information',
                properties: {
                    packageInfo: {
                        type: 'object',
                        properties: {
                            packageId: { type: 'string', nullable: true },
                            packageCode: { type: 'string' },
                            packageSource: { type: 'string' },
                            packageStatus: { type: 'string' },
                            vendorCode: { type: 'string', nullable: true },
                            productCode: { type: 'string', nullable: true },
                            searchKey: { type: 'string' },
                            adFree: { type: 'boolean' }
                        }
                    },
                    addOns: {
                        type: 'array',
                        items: { type: 'object' }
                    },
                    multiPackageTracking: { type: 'string' },
                    productInfo: { type: 'object', nullable: true }
                }
            },
            isMVPDGhostAccount: {
                type: 'boolean',
                description: 'Whether account is an MVPD ghost account'
            },
            nflLTSOptIn: {
                type: 'string',
                description: 'NFL LTS opt-in status, "false" for now'
            },
            nflLTSOptInTime: {
                type: 'integer',
                description: 'NFL LTS opt-in time, 0 for now'
            },
            nflOptIn: {
                type: 'string',
                description: 'NFL opt-in status, "false" for now'
            },
            optIn: {
                type: 'boolean',
                description: 'User opt-in status'
            },
            packageStatusTracking: {
                type: 'string',
                description: 'Package status tracking information'
            },
            parentalControl: {
                type: 'string',
                description: 'Parental control status, "allowed" for now'
            },
            parentalControlLivetvPinEnabled: {
                type: 'boolean',
                description: 'Live TV parental control PIN enabled status'
            },
            parentalControlPIN: {
                type: 'string',
                description: 'Parental control PIN, "false" for now'
            },
            ppid: {
                type: 'string',
                description: 'Publisher provided ID'
            },
            requirePinSwitchProfileEnabled: {
                type: 'boolean',
                description: 'Whether PIN is required for profile switching'
            }
        }
    },

    UserStatus: {
        type: 'object',
        properties: {
            type: {
                type: 'string',
                enum: ['REGISTERED', 'MVPD_AUTHZ']
            },
            description: {
                type: 'string'
            }
        }
    },

    ErrorResponse: {
        type: 'object',
        properties: {
            message: {
                type: 'string'
            },
            error: {
                type: 'object'
            }
        }
    }
};