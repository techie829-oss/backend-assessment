// src/utils/errors.ts

export interface ErrorResponse {
    error: string;
    message: string;
}

export function createErrorResponse(error: string, message: string): ErrorResponse {
    return {
        error,
        message,
    };
}

export const API_ERROR = "API_ERROR";
export const VALIDATION_ERROR = "VALIDATION_ERROR";
export const AUTH_ERROR = "AUTH_ERROR";
