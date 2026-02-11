// src/tests/authLambda.test.ts
import { handler } from '../authLambda';
import type { APIGatewayProxyEvent, Context } from 'aws-lambda';
import { createErrorResponse } from '../utils/errors';

describe('Auth Lambda Handler', () => {
    const mockContext = {} as Context;

    // Mock valid event
    const createMockEvent = (body: any): APIGatewayProxyEvent => ({
        body: JSON.stringify(body),
        headers: {},
        multiValueHeaders: {},
        httpMethod: 'POST',
        isBase64Encoded: false,
        path: '/auth',
        pathParameters: null,
        queryStringParameters: null,
        multiValueQueryStringParameters: null,
        stageVariables: null,
        requestContext: {} as any,
        resource: '',
    });

    test('should return success and token for valid credentials', async () => {
        const validBody = { email: 'test@example.com', password: 'password123' };
        const event = createMockEvent(validBody);

        const result = await handler(event, mockContext);

        expect(result.statusCode).toBe(200);
        const body = JSON.parse(result.body);
        expect(body.success).toBe(true);
        expect(body.token).toBe('mockToken123');
    });

    test('should return error for invalid email', async () => {
        const invalidEmailBody = { email: 'invalid-email', password: 'password123' };
        const event = createMockEvent(invalidEmailBody);

        const result = await handler(event, mockContext);

        expect(result.statusCode).toBe(400);
        const body = JSON.parse(result.body);
        expect(body.success).toBe(false);
        expect(body.error).toBe('Invalid email or password');
    });

    test('should return error for password too short', async () => {
        const shortPasswordBody = { email: 'test@example.com', password: 'short' };
        const event = createMockEvent(shortPasswordBody);

        const result = await handler(event, mockContext);

        expect(result.statusCode).toBe(400);
        const body = JSON.parse(result.body);
        expect(body.success).toBe(false);
        expect(body.error).toBe('Invalid email or password');
    });

    test('should handle missing body gracefully (or empty fields)', async () => {
        const emptyBody = {};
        const event = createMockEvent(emptyBody);

        const result = await handler(event, mockContext);

        expect(result.statusCode).toBe(400); // Validation failure
        const body = JSON.parse(result.body);
        expect(body.success).toBe(false);
    });
});
