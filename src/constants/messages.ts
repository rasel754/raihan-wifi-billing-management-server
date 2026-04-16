export const MESSAGES = {
    SUCCESS: {
        CREATED: 'Resource created successfully',
        FETCHED: 'Data fetched successfully',
        UPDATED: 'Resource updated successfully',
        DELETED: 'Resource deleted successfully',
    },
    ERROR: {
        NOT_FOUND: 'Resource not found',
        UNAUTHORIZED: 'You are not authorized',
        FORBIDDEN: 'Access forbidden',
        INTERNAL_SERVER: 'Internal server error',
        VALIDATION_FAILED: 'Validation failed',
    },
} as const;
