import type { APIGatewayProxyEvent, APIGatewayAuthorizerResult, Context } from 'aws-lambda';

// Token verification can be mocked (no need for real JWT validation).
// Getting secret from environment variable for production readiness.
const SECRET_TOKEN = process.env.AUTH_SECRET_TOKEN || "my-secure-token";

export const handler = async (event: APIGatewayProxyEvent, _context: Context): Promise<APIGatewayAuthorizerResult> => {
    // Check Authorization header (case insensitive for header name, usually)
    // APIGatewayProxyEvent headers can be undefined or null
    const headers = event.headers || {};
    const authHeader = headers['Authorization'] || headers['authorization'];

    const effect = authHeader === SECRET_TOKEN ? 'Allow' : 'Deny';

    // Mock response structure for Lambda Authorizer
    // A Token Authorizer usually returns a policy document.
    // However, the requirement says output: { "isAuthorized": true } (Simple authorizer structure / Lambda Authorizer Payload Format V2 ?)
    // Wait, requirement says "Output: { isAuthorized: true } or { isAuthorized: false }".
    // This looks like the Lambda Authorizer payload format v2 for HTTP APIs.
    // If working with REST APIs, it would be a Policy Document.
    // I will assume HTTP API format given the simplicity request.

    /* 
       For clarity: 
       If this was a standard custom authorizer for REST: return Policy Document
       If this is for HTTP API (v2): return { isAuthorized: boolean }
       
       Going with V2 format based on requirements output example.
    */

    const isAuthorized = authHeader === SECRET_TOKEN;

    return {
        // @ts-ignore: TS types for APIGatewayAuthorizerResult often assume callback style or full policy. 
        // For simple response format (HTTP API), we return strictly the object.
        isAuthorized: isAuthorized,
        // context: { ... } // Optional
    } as any;
};
