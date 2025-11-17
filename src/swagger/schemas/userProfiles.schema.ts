export const userProfilesSchemas = {
    UserProfile: {
        type: 'object',
        properties: {
            id: {
                type: 'integer',
                format: 'int32',
                example: 1
            },
            userId: {
                type: 'integer',
                format: 'int32',
                example: 1001
            },
            name: {
                type: 'string',
                example: 'John Doe'
            },
            locale: {
                type: 'string',
                example: 'en-US'
            },
            profilePic: {
                type: 'string',
                example: 'profile1.jpg'
            },
            profilePicPath: {
                type: 'string',
                example: '/images/profile1.jpg',
                nullable: true
            },
            isMasterProfile: {
                type: 'boolean',
                example: true
            },
            profileType: {
                type: 'string',
                example: 'adult'
            },
            orderId: {
                type: 'integer',
                format: 'int32',
                nullable: true
            },
            screenTimeLimitSeconds: {
                type: 'integer',
                format: 'int32',
                example: 3600
            },
            screenTimeLimitEnabled: {
                type: 'boolean',
                example: true
            },
            isDeleted: {
                type: 'boolean',
                example: false
            },
            isLocked: {
                type: 'boolean',
                example: false
            },
            referenceProfileId: {
                type: 'integer',
                format: 'int32',
                example: 0
            }
        },
        required: ['id', 'userId', 'name', 'isMasterProfile', 'profileType']
    },

    UserProfilesResponse: {
        type: 'object',
        properties: {
            profiles: {
                type: 'array',
                items: {
                    $ref: '#/components/schemas/UserProfile'
                }
            },
            success: {
                type: 'boolean',
                example: true
            }
        },
        required: ['profiles', 'success']
    }
};