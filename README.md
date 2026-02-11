# Backend Assessment Implementation

This project implements the backend services as per the requirements.

## Project Structure

```
src/
 ├── authLambda.ts            # Authentication Lambda (Login/Validation)
 ├── weatherLambda.ts         # Weather API Lambda (External API Integration)
 ├── authorizer.ts            # JWT Authorizer Lambda
 ├── utils/
 │    ├── cache.ts            # In-memory Cache Implementation
 │    ├── retry.ts            # Exponential Backoff Retry Logic
 │    ├── errors.ts           # Standardized Error Responses
 └── tests/
      ├── authLambda.test.ts  # Jest Unit Tests
```

## How It Works

### 1. Retry Mechanism (`src/utils/retry.ts`)
The retry logic is implemented as a generic wrapper function `retryWithBackoff`.
- It accepts an async operation.
- If the operation fails, it waits for a calculated delay before retrying.
- The delay follows an **exponential backoff** strategy: `Base Delay * (Backoff Factor ^ Attempt)`.
- Default settings: 2 retries (total 3 attempts), 1000ms base delay, 2.0 backoff factor.

### 2. Caching Strategy (`src/utils/cache.ts`)
An in-memory caching mechanism `InMemCache` is used for the Weather API.
- It stores weather data keyed by the city name.
- Each entry has a `timestamp` and a Time-To-Live (TTL) of **60 seconds**.
- On every request, the cache checks if valid data exists. If so, it returns the cached data immediately (Cache Hit), avoiding an external API call.
- If the data is missing or expired (Cache Miss), it fetches fresh data and updates the cache.
- The cache instance is defined *outside* the Lambda handler to persist across warm Lambda invocations.

### 3. Authentication & Authorization
- **Auth Lambda**: Validates email format and password length (>8 chars). Returns a mock token on success.
- **Authorizer**: A simple Lambda Authorizer that checks the `Authorization` header against a predefined secret token.

## How to Run Tests

The project uses **Jest** for unit testing.

1. Install dependencies (if not already done):
   ```bash
   npm install
   ```

2. Run the tests:
   ```bash
   npm test
   # OR
   npx jest
   ```

3. Run type checking:
   ```bash
   npx tsc --noEmit
   ```

## Configuration

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

- **WEATHER_API_KEY**: Required. Get a free key from [OpenWeatherMap](https://openweathermap.org/api).
- **AUTH_SECRET_TOKEN**: Optional. Secret token for API authorization (default: `my-secure-token`).
- **Node.js**: Requires Node.js 18+ for native `fetch` support.
