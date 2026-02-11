Got it 👍
Below is a **FULL, CLEAR, CAREFULLY WRITTEN REQUIREMENT DOCUMENT** that you can **directly share with an agent / developer / consultant**.

It is written in a **professional, unambiguous, step-by-step way**, so there is **no confusion, no assumption, no over/under delivery**.

You can copy this as a **DOC / PDF / Notion / Email**.

---

# 📘 Backend Assessment – Requirements & Project Structure

**Technology Stack:** Node.js, TypeScript, AWS Lambda
**Focus:** Clean backend design, reliability, scalability, and production readiness

---

## 1️⃣ Objective

The objective of this assignment is to design and implement **backend services using TypeScript and AWS Lambda**, demonstrating:

* Clean code and structure
* Input validation
* Error handling
* Retry mechanisms
* Caching
* Testing
* API security via JWT authorization

The solution should reflect **real-world production standards**, not just a demo.

---

## 2️⃣ Scope of Work

The agent is required to implement **FOUR backend components**:

1. Authentication Lambda (with validation & unit test)
2. Weather API Lambda (external API integration)
3. Retry, caching, and structured error handling
4. JWT Authorizer Lambda

---

## 3️⃣ Functional Requirements

---

### 🔹 Task 1: Authentication Lambda (Validation + Unit Test)

#### Description

Create an AWS Lambda function that validates login credentials and returns a mock authentication token.

#### Input

```json
{
  "email": "string",
  "password": "string"
}
```

#### Validation Rules

* Email must be valid (must contain `@`)
* Password must be at least **8 characters**
* Invalid input should return an error response

#### Output

**Success**

```json
{
  "success": true,
  "token": "mockToken123"
}
```

**Failure**

```json
{
  "success": false,
  "error": "Invalid email or password"
}
```

#### Testing Requirement

* Write **unit tests using Jest**
* Tests must cover:

  * Valid input
  * Invalid email
  * Invalid password

---

### 🔹 Task 2: Weather API Lambda

#### Description

Create a Lambda function that fetches weather data for a given city using a **public weather API** (e.g., OpenWeatherMap).

#### Input

```json
{
  "city": "string"
}
```

#### Output (Example)

```json
{
  "city": "London",
  "temp": 22,
  "conditions": "Clear"
}
```

#### Functional Rules

* City is mandatory
* Temperature should be returned in **Celsius**
* Only required fields should be returned (no raw API dump)

---

### 🔹 Task 3: Reliability (Retry, Cache, Errors)

This task applies to the **Weather API Lambda**.

#### Retry Mechanism

* Implement retry logic for external API calls
* Retry **2 times**
* Use **exponential backoff** (e.g., 1s → 2s)

#### Caching

* Cache weather results **per city**
* Cache TTL: **60 seconds**
* If cached data exists, return it instead of calling the API

#### Error Handling

* Use **structured error responses**
* Do not expose raw errors

**Example Error**

```json
{
  "error": "API_ERROR",
  "message": "Failed to fetch weather data"
}
```

---

### 🔹 Task 4: JWT Authorizer Lambda

#### Description

Create a simple Lambda authorizer to protect APIs.

#### Logic

* Read token from `Authorization` header
* If token matches predefined value → allow
* Otherwise → deny

#### Output

```json
{
  "isAuthorized": true
}
```

or

```json
{
  "isAuthorized": false
}
```

> Note: Token verification can be mocked (no need for real JWT validation).

---

## 4️⃣ Non-Functional Requirements

* Code must be written in **TypeScript**
* Use **async/await**
* Follow **clean code principles**
* Functions should be **stateless**
* Separate logic into reusable utilities
* Add comments where logic is non-obvious
* Console logging allowed for error tracking

---

## 5️⃣ Project Structure (MANDATORY)

The project **must follow this structure**:

```
src/
 ├── authLambda.ts            # Login / validation Lambda
 ├── weatherLambda.ts         # Weather API Lambda
 ├── authorizer.ts            # JWT Authorizer
 ├── utils/
 │    ├── cache.ts            # In-memory cache logic
 │    ├── retry.ts            # Retry with exponential backoff
 │    ├── errors.ts           # Standard error responses
 └── tests/
      ├── authLambda.test.ts  # Unit tests (Jest)
```

---

## 6️⃣ Deliverables

The agent must provide:

1. Complete TypeScript source code
2. Unit tests for authentication Lambda
3. Clean, readable folder structure
4. README or comments explaining:

   * How retry works
   * How cache works
   * How to run tests

---

## 7️⃣ Evaluation Criteria

The solution will be evaluated based on:

* Code readability & structure
* Correctness of validation and logic
* Error handling quality
* Retry & caching implementation
* Test coverage
* Production readiness mindset

---

## 8️⃣ Important Notes for Agent

* Do **NOT** over-engineer (no Kubernetes, no Terraform)
* Focus on **clarity and correctness**
* Mock external integrations where appropriate
* Treat this as **production backend code**, not a tutorial

---

## 9️⃣ Optional Enhancements (Good to Have)

(Not mandatory, but appreciated)

* Environment variable usage
* Basic logging abstraction
* Config separation

---
