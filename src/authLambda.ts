import type { APIGatewayProxyEvent, APIGatewayProxyResult, Context } from 'aws-lambda';

interface AuthResponse {
    success: boolean;
    token?: string;
    error?: string;
}

export const handler = async (event: APIGatewayProxyEvent, _context: Context): Promise<APIGatewayProxyResult> => {
    try {
        const body = event.body ? JSON.parse(event.body) : {};
        const { email, password } = body;

        // Validation Rules:
        // * Email must be valid (must contain `@`)
        // * Password must be at least **8 characters**

        if (!email || typeof email !== 'string' || !email.includes('@')) {
            return {
                statusCode: 400,
                body: JSON.stringify({ success: false, error: 'Invalid email or password' }),
            };
        }

        if (!password || typeof password !== 'string' || password.length < 8) {
            return {
                statusCode: 400,
                body: JSON.stringify({ success: false, error: 'Invalid email or password' }),
            };
        }

        // Mock authentication success
        return {
            statusCode: 200,
            body: JSON.stringify({ success: true, token: 'mockToken123' }),
        };

    } catch (e) {
        return {
            statusCode: 500,
            body: JSON.stringify({ success: false, error: 'Internal Server Error' }),
        };
    }
};
