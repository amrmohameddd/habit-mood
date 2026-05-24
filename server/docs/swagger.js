export const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Habit Mood API',
            version: '1.0.0',
            description: 'API for managing user health habits and mood tracking',
            contact: {
                name: 'Habit Mood Support',
                email: 'support@habitmood.com',
            },
        },
        servers: [
            {
                url: 'http://localhost:5000/api',
                description: 'Development server',
            },
            {
                url: 'http://localhost:3000/api',
                description: 'Production server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: 'JWT token obtained from login endpoint',
                },
            },
            schemas: {
                MoodValue: {
                    type: 'string',
                    enum: ['very_bad', 'bad', 'neutral', 'good', 'excellent'],
                    description: 'Select one mood value from the dropdown',
                    example: 'good',
                },
                FoodQualityValue: {
                    type: 'string',
                    enum: ['healthy', 'average', 'unhealthy'],
                    description: 'Select one food quality value from the dropdown',
                    example: 'healthy',
                },
                User: {
                    type: 'object',
                    required: ['name', 'email', 'password', 'age', 'weight', 'height', 'goal'],
                    properties: {
                        _id: {
                            type: 'string',
                            description: 'User unique identifier',
                            example: '507f1f77bcf86cd799439011',
                        },
                        name: {
                            type: 'string',
                            minLength: 2,
                            maxLength: 50,
                            description: 'User full name',
                            example: 'Ahmed Mohamed',
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                            description: 'User email address',
                            example: 'ahmed@example.com',
                        },
                        age: {
                            type: 'number',
                            minimum: 18,
                            maximum: 150,
                            description: 'User age in years',
                            example: 28,
                        },
                        weight: {
                            type: 'number',
                            minimum: 30,
                            maximum: 500,
                            description: 'User weight in kilograms',
                            example: 75,
                        },
                        height: {
                            type: 'number',
                            minimum: 100,
                            maximum: 250,
                            description: 'User height in centimeters',
                            example: 180,
                        },
                        goal: {
                            type: 'string',
                            enum: [
                                'Lose weight',
                                'Build muscle',
                                'Maintain weight',
                                'Improve sleep',
                                'Drink more water',
                                'Increase daily steps',
                                'Improve mood',
                                'Reduce stress',
                                'Eat healthier',
                            ],
                            description: 'User health goal',
                            example: 'Lose weight',
                        },
                        profileImage: {
                            type: 'object',
                            properties: {
                                url: {
                                    type: 'string',
                                    description: 'Profile image URL from Cloudinary',
                                    example: 'https://res.cloudinary.com/...',
                                },
                                publicId: {
                                    type: 'string',
                                    description: 'Cloudinary public ID for the image',
                                    example: 'habit-mood/users/user123',
                                },
                            },
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'User account creation timestamp',
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Last update timestamp',
                        },
                    },
                },
                RegisterRequest: {
                    type: 'object',
                    required: ['name', 'email', 'password', 'age', 'weight', 'height', 'goal'],
                    properties: {
                        name: {
                            type: 'string',
                            example: 'Ahmed Mohamed',
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                            example: 'ahmed@example.com',
                        },
                        password: {
                            type: 'string',
                            minLength: 6,
                            example: 'password123',
                        },
                        age: {
                            type: 'number',
                            example: 28,
                        },
                        weight: {
                            type: 'number',
                            example: 75,
                        },
                        height: {
                            type: 'number',
                            example: 180,
                        },
                        goal: {
                            type: 'string',
                            example: 'Lose weight',
                        },
                    },
                },
                LoginRequest: {
                    type: 'object',
                    required: ['email', 'password'],
                    properties: {
                        email: {
                            type: 'string',
                            format: 'email',
                            example: 'ahmed@example.com',
                        },
                        password: {
                            type: 'string',
                            example: 'password123',
                        },
                    },
                },
                LoginResponse: {
                    type: 'object',
                    properties: {
                        token: {
                            type: 'string',
                            description: 'JWT authentication token',
                            example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
                        },
                        user: {
                            $ref: '#/components/schemas/User',
                        },
                    },
                },
                UpdateProfileRequest: {
                    type: 'object',
                    properties: {
                        name: {
                            type: 'string',
                            example: 'Ahmed Mohamed Updated',
                        },
                        age: {
                            type: 'number',
                            example: 29,
                        },
                        weight: {
                            type: 'number',
                            example: 72,
                        },
                        height: {
                            type: 'number',
                            example: 180,
                        },
                        goal: {
                            type: 'string',
                            example: 'Build muscle',
                        },
                    },
                },
                UpdatePasswordRequest: {
                    type: 'object',
                    required: ['oldPassword', 'newPassword'],
                    properties: {
                        oldPassword: {
                            type: 'string',
                            example: 'oldpassword123',
                        },
                        newPassword: {
                            type: 'string',
                            minLength: 6,
                            example: 'newpassword456',
                        },
                    },
                },
                HealthRecordRequest: {
                    type: 'object',
                    required: ['sleepHours', 'waterIntake', 'steps', 'mood', 'foodQuality'],
                    properties: {
                        sleepHours: {
                            type: 'number',
                            example: 7.5,
                            description: 'Number of hours slept',
                        },
                        waterIntake: {
                            type: 'number',
                            example: 2.5,
                            description: 'Water intake in liters',
                        },
                        steps: {
                            type: 'number',
                            example: 8500,
                            description: 'Daily step count',
                        },
                        mood: {
                            $ref: '#/components/schemas/MoodValue',
                        },
                        foodQuality: {
                            $ref: '#/components/schemas/FoodQualityValue',
                        },
                    },
                },
                HealthRecord: {
                    type: 'object',
                    properties: {
                        _id: {
                            type: 'string',
                            example: '507f1f77bcf86cd799439011',
                        },
                        userId: {
                            type: 'string',
                            example: '507f1f77bcf86cd799439012',
                        },
                        sleepHours: {
                            type: 'number',
                            example: 7.5,
                        },
                        waterIntake: {
                            type: 'number',
                            example: 2.5,
                        },
                        steps: {
                            type: 'number',
                            example: 8500,
                        },
                        mood: {
                            $ref: '#/components/schemas/MoodValue',
                        },
                        foodQuality: {
                            $ref: '#/components/schemas/FoodQualityValue',
                        },
                        score: {
                            type: 'number',
                            example: 82,
                        },
                        analysis: {
                            type: 'string',
                            example: 'Your sleep and water intake are solid, and your steps are above average.',
                        },
                        advice: {
                            type: 'array',
                            items: {
                                type: 'string',
                            },
                            example: ['Keep your water intake steady', 'Aim for a consistent bedtime', 'Add a short walk after meals'],
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time',
                        },
                    },
                },
                DashboardResponse: {
                    type: 'object',
                    properties: {
                        averages: {
                            type: 'object',
                            properties: {
                                sleep: { type: 'number', example: 7.5 },
                                water: { type: 'number', example: 2.2 },
                                steps: { type: 'number', example: 9200 },
                                score: { type: 'number', example: 84 },
                            },
                        },
                        consistency: { type: 'number', example: 85 },
                        trend: { type: 'number', example: 4 },
                        charts: {
                            type: 'object',
                            properties: {
                                steps: {
                                    type: 'array',
                                    items: {
                                        type: 'object',
                                        properties: {
                                            date: { type: 'string', format: 'date-time' },
                                            steps: { type: 'number' },
                                        },
                                    },
                                },
                                sleep: {
                                    type: 'array',
                                    items: {
                                        type: 'object',
                                        properties: {
                                            date: { type: 'string', format: 'date-time' },
                                            sleep: { type: 'number' },
                                        },
                                    },
                                },
                            },
                        },
                        ai: {
                            type: 'object',
                            properties: {
                                insight: { type: 'string', example: 'Your sleep consistency improved' },
                                recommendation: { type: 'string', example: 'Maintain your sleep schedule' },
                            },
                        },
                        latest: { $ref: '#/components/schemas/HealthRecord' },
                        history: {
                            type: 'array',
                            items: { $ref: '#/components/schemas/HealthRecord' },
                        },
                    },
                },
                Error: {
                    type: 'object',
                    properties: {
                        message: {
                            type: 'string',
                            description: 'Error message',
                        },
                    },
                },
            },
        },
        paths: {
            '/user/register': {
                post: {
                    tags: ['User Authentication'],
                    summary: 'Register a new user',
                    description: 'Create a new user account with health information',
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/RegisterRequest',
                                },
                            },
                        },
                    },
                    responses: {
                        '200': {
                            description: 'User registered successfully',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/User',
                                    },
                                },
                            },
                        },
                        '400': {
                            description: 'User already exists or validation error',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                    example: {
                                        message: 'User exists',
                                    },
                                },
                            },
                        },
                    },
                },
            },
            '/user/login': {
                post: {
                    tags: ['User Authentication'],
                    summary: 'User login',
                    description: 'Authenticate user and receive JWT token',
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/LoginRequest',
                                },
                            },
                        },
                    },
                    responses: {
                        '200': {
                            description: 'Login successful',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/LoginResponse',
                                    },
                                },
                            },
                        },
                        '400': {
                            description: 'Invalid email or password',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                    examples: {
                                        invalidEmail: {
                                            value: {
                                                message: 'Invalid email',
                                            },
                                        },
                                        invalidPassword: {
                                            value: {
                                                message: 'Invalid password',
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
            '/user/profile': {
                get: {
                    tags: ['User Profile'],
                    summary: 'Get user profile',
                    description: 'Retrieve current user profile information (password excluded)',
                    security: [
                        {
                            bearerAuth: [],
                        },
                    ],
                    responses: {
                        '200': {
                            description: 'User profile retrieved successfully',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/User',
                                    },
                                },
                            },
                        },
                        '401': {
                            description: 'Unauthorized - missing or invalid token',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                },
                            },
                        },
                    },
                },
            },
            '/user/update': {
                put: {
                    tags: ['User Profile'],
                    summary: 'Update user profile',
                    description: 'Update user health information and personal details',
                    security: [
                        {
                            bearerAuth: [],
                        },
                    ],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/UpdateProfileRequest',
                                },
                            },
                        },
                    },
                    responses: {
                        '200': {
                            description: 'Profile updated successfully',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/User',
                                    },
                                },
                            },
                        },
                        '401': {
                            description: 'Unauthorized - missing or invalid token',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                },
                            },
                        },
                    },
                },
            },
            '/user/password': {
                put: {
                    tags: ['User Profile'],
                    summary: 'Update user password',
                    description: 'Change user password with old password verification',
                    security: [
                        {
                            bearerAuth: [],
                        },
                    ],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/UpdatePasswordRequest',
                                },
                            },
                        },
                    },
                    responses: {
                        '200': {
                            description: 'Password updated successfully',
                            content: {
                                'application/json': {
                                    schema: {
                                        type: 'object',
                                        properties: {
                                            message: {
                                                type: 'string',
                                                example: 'Password updated',
                                            },
                                        },
                                    },
                                },
                            },
                        },
                        '400': {
                            description: 'Wrong current password',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                    example: {
                                        message: 'Wrong password',
                                    },
                                },
                            },
                        },
                        '401': {
                            description: 'Unauthorized - missing or invalid token',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                },
                            },
                        },
                    },
                },
            },
            '/user/upload-image': {
                post: {
                    tags: ['User Profile Image'],
                    summary: 'Upload profile image',
                    description: 'Upload user profile image to Cloudinary. Supports jpg, jpeg, png, webp. Max 5MB. Image will be resized to 500x500.',
                    security: [
                        {
                            bearerAuth: [],
                        },
                    ],
                    requestBody: {
                        required: true,
                        content: {
                            'multipart/form-data': {
                                schema: {
                                    type: 'object',
                                    required: ['image'],
                                    properties: {
                                        image: {
                                            type: 'string',
                                            format: 'binary',
                                            description: 'Image file (jpg, jpeg, png, webp)',
                                        },
                                    },
                                },
                            },
                        },
                    },
                    responses: {
                        '200': {
                            description: 'Image uploaded successfully',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/User',
                                    },
                                },
                            },
                        },
                        '400': {
                            description: 'Invalid file type or size exceeds limit',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                    example: {
                                        message: 'Only images allowed',
                                    },
                                },
                            },
                        },
                        '401': {
                            description: 'Unauthorized - missing or invalid token',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                },
                            },
                        },
                    },
                },
            },
            '/user/delete-image': {
                delete: {
                    tags: ['User Profile Image'],
                    summary: 'Delete profile image',
                    description: 'Delete user profile image from Cloudinary',
                    security: [
                        {
                            bearerAuth: [],
                        },
                    ],
                    responses: {
                        '200': {
                            description: 'Image deleted successfully',
                            content: {
                                'application/json': {
                                    schema: {
                                        type: 'object',
                                        properties: {
                                            message: {
                                                type: 'string',
                                                example: 'Image deleted',
                                            },
                                        },
                                    },
                                },
                            },
                        },
                        '400': {
                            description: 'No image to delete',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                    example: {
                                        message: 'No image',
                                    },
                                },
                            },
                        },
                        '401': {
                            description: 'Unauthorized - missing or invalid token',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                },
                            },
                        },
                    },
                },
            },
            '/health/add': {
                post: {
                    tags: ['Health Tracking'],
                    summary: 'Add health record and analyze it with AI',
                    description: 'Create a new health record, calculate a baseline score, and enrich it with AI analysis and advice.',
                    security: [
                        {
                            bearerAuth: [],
                        },
                    ],
                    requestBody: {
                        required: true,
                        content: {
                            'application/x-www-form-urlencoded': {
                                schema: {
                                    $ref: '#/components/schemas/HealthRecordRequest',
                                },
                            },
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/HealthRecordRequest',
                                },
                            },
                        },
                    },
                    responses: {
                        '200': {
                            description: 'Health record created successfully',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/HealthRecord',
                                    },
                                },
                            },
                        },
                        '400': {
                            description: 'Missing or invalid health fields',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                    example: {
                                        message: 'All health fields are required',
                                    },
                                },
                            },
                        },
                        '401': {
                            description: 'Unauthorized - missing or invalid token',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                },
                            },
                        },
                        '500': {
                            description: 'Server or AI analysis error',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                },
                            },
                        },
                    },
                },
            },
            '/health/my-records': {
                get: {
                    tags: ['Health Tracking'],
                    summary: 'Get all health records for current user',
                    security: [
                        {
                            bearerAuth: [],
                        },
                    ],
                    responses: {
                        '200': {
                            description: 'Health records retrieved successfully',
                            content: {
                                'application/json': {
                                    schema: {
                                        type: 'array',
                                        items: {
                                            $ref: '#/components/schemas/HealthRecord',
                                        },
                                    },
                                },
                            },
                        },
                        '401': {
                            description: 'Unauthorized - missing or invalid token',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                },
                            },
                        },
                    },
                },
            },
            '/health/latest': {
                get: {
                    tags: ['Health Tracking'],
                    summary: 'Get the latest health record for current user',
                    security: [
                        {
                            bearerAuth: [],
                        },
                    ],
                    responses: {
                        '200': {
                            description: 'Latest health record retrieved successfully',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/HealthRecord',
                                    },
                                },
                            },
                        },
                        '401': {
                            description: 'Unauthorized - missing or invalid token',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                },
                            },
                        },
                    },
                },
            },
            '/dashboard': {
                get: {
                    tags: ['Dashboard'],
                    summary: 'Get user dashboard summary',
                    description: 'Retrieve aggregated averages, charts, trend, consistency and AI insights for the user (requires authentication)',
                    security: [
                        {
                            bearerAuth: [],
                        },
                    ],
                    responses: {
                        '200': {
                            description: 'Dashboard retrieved successfully',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/DashboardResponse',
                                    },
                                },
                            },
                        },
                        '401': {
                            description: 'Unauthorized - missing or invalid token',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                },
                            },
                        },
                        '500': {
                            description: 'Server error',
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/Error',
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
    },
    apis: ['./routes/*.js'],
};
