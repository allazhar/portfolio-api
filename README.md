# Assignment 2: Personal Portfolio Management System (Express.js)

- **Student:** Allazhar Aldongarov
- **Group:** `[YOUR GROUP]`

---

## Objective

The goal of this assignment is to build a backend REST API using **Node.js** and **Express.js** for managing personal portfolio profiles. The project focuses on applying **MVC architecture**, **modular routing** (`express.Router()`), **custom middleware** (request logging and input validation), and **centralized error handling**, with all endpoints verified in **Postman**.

---

## Project Structure (MVC Architecture)

```text
portfolio-api/
├── app.js                         # Express app setup, middleware registration, server startup
├── package.json                   # Project metadata and dependencies
├── routes/
│   └── profileRoutes.js           # Modular router for /api/profiles endpoints
├── controllers/
│   └── profileController.js       # Request handling, ID validation, HTTP responses
├── models/
│   └── profileModel.js            # In-memory data storage and CRUD data operations
├── middleware/
│   ├── requestLogger.js           # Logs timestamp, HTTP method, and requested URL
│   ├── validateProfile.js         # Validates required profile fields and email format
│   └── errorHandler.js            # Centralized error handler (400 JSON errors, 500 server errors)
└── screenshots/                   # Postman test screenshots
```

---

## Project Setup & Running

1. Clone the repository and open the project directory:
   ```bash
   git clone <repository-url>
   cd portfolio-api
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. The server runs on `http://localhost:3000`.

---

## Description of Steps

### Step 1 — Initialize Node.js Project
Initialized the project with `npm init -y`, installed Express (`npm install express`), and configured the `start` script in `package.json`.

### Step 2 — Configure Express Server
Created `app.js` with `express.json()` middleware for parsing JSON request bodies, a root health endpoint (`GET /`), and server startup listening on port `3000`.

### Step 3 — Implement MVC Architecture
Separated application concerns into distinct layers:
- **Model (`models/profileModel.js`)**: Stores profile objects in a JavaScript array with auto-incrementing `id` and exposes CRUD methods (`getAllProfiles`, `getProfileById`, `createProfile`, `updateProfile`, `deleteProfile`).
- **Controller (`controllers/profileController.js`)**: Validates numeric `:id` route parameters, calls model functions, returns structured JSON responses with appropriate HTTP status codes, and forwards unexpected errors via `next(err)`.
- **Routes (`routes/profileRoutes.js`)**: Maps HTTP methods and URLs to controller functions without placing business logic in `app.js`.

### Step 4 — Implement Modular Routing
Created `routes/profileRoutes.js` using `express.Router()` and mounted it in `app.js` under the `/api/profiles` prefix.

### Step 5 — Develop Profile Management CRUD
Implemented full CRUD support for profiles containing `id`, `name`, `email`, `professionalTitle`, and `biography`.

### Step 6 — Implement Middleware and Error Handling
- **`middleware/requestLogger.js`**: Logs every incoming request with ISO timestamp, HTTP method, and URL.
- **`middleware/validateProfile.js`**: Attached to `POST /api/profiles` and `PUT /api/profiles/:id` to verify that all required fields are non-empty strings and that `email` matches a valid email format, returning `400 Bad Request` on failure.
- **404 Not Found Handler (`app.js`)**: Catches all unmatched routes and returns a structured `404` JSON response.
- **Centralized Error Handler (`middleware/errorHandler.js`)**: Handles malformed JSON syntax errors with `400 Bad Request` and unexpected server errors with `500 Internal Server Error`.

### Step 7 — Test Endpoints Using Postman
Tested all valid CRUD operations and invalid/edge-case requests in Postman, verifying HTTP status codes and JSON response bodies.

---

## API Endpoints Documentation

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| `GET` | `/` | Health check endpoint | `200 OK` |
| `GET` | `/api/profiles` | Retrieve all profiles | `200 OK` |
| `GET` | `/api/profiles/:id` | Retrieve a specific profile by ID | `200 OK` |
| `POST` | `/api/profiles` | Create a new profile | `201 Created` |
| `PUT` | `/api/profiles/:id` | Update an existing profile | `200 OK` |
| `DELETE` | `/api/profiles/:id` | Delete a profile | `200 OK` |

### Sample Request Body (`POST` / `PUT`)

```json
{
  "name": "Aruzhan",
  "email": "aruzhan@example.com",
  "professionalTitle": "Backend Developer",
  "biography": "Node.js and Express developer"
}
```

### Error Responses

- `400 Bad Request` — Missing/invalid required fields, invalid email format, invalid profile ID, or malformed JSON body.
- `404 Not Found` — Profile ID does not exist or unknown route requested.
- `500 Internal Server Error` — Unexpected server-side error caught by centralized error handler.

---

## Postman Testing Results

### 1. GET `/api/profiles` — Retrieve All Profiles (`200 OK`)
![GET all profiles](screenshots/01-get-all.png)

### 2. GET `/api/profiles/1` — Retrieve Specific Profile (`200 OK`)
![GET profile by ID](screenshots/02-get-by-id.png)

### 3. POST `/api/profiles` — Create a New Profile (`201 Created`)
![POST create profile](screenshots/03-post-create.png)

### 4. PUT `/api/profiles/2` — Update an Existing Profile (`200 OK`)
![PUT update profile](screenshots/04-put-update.png)

### 5. DELETE `/api/profiles/2` — Delete a Profile (`200 OK`)
![DELETE profile](screenshots/05-delete.png)

### 6. POST `/api/profiles` — Validation Error: Missing Required Fields (`400 Bad Request`)
![POST missing required fields](screenshots/06-post-missing-fields.png)

### 7. POST `/api/profiles` — Validation Error: Invalid Email Format (`400 Bad Request`)
![POST invalid email](screenshots/07-post-invalid-email.png)

### 8. POST `/api/profiles` — Error Handling: Malformed JSON Body (`400 Bad Request`)
![POST invalid JSON](screenshots/08-post-invalid-json.png)

### 9. GET `/api/profiles/999` — Nonexistent Profile (`404 Not Found`)
![GET nonexistent profile](screenshots/09-get-not-found.png)

### 10. GET `/api/unknown` — Unknown Route (`404 Not Found`)
![GET unknown route](screenshots/10-unknown-route.png)

---

## Summary & Reflection

In this assignment, I built a structured REST API using Node.js and Express.js following the MVC architectural pattern. Separating data management (`models`), business logic (`controllers`), modular routing (`routes`), and reusable `middleware` made the codebase cleaner, easier to maintain, and ready to scale with additional resources or a database in the future. Implementing request logging, input validation, 404 route handling, and centralized error handling improved API reliability, and testing both valid and invalid scenarios in Postman confirmed that every endpoint returns consistent JSON responses and proper HTTP status codes.
