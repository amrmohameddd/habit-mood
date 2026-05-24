# Habit Mood Server

This is the backend for **Habit Mood**, built with **Node.js, Express, and MongoDB**. It handles authentication, health record tracking, AI-powered dashboard insights, profile image uploads, and API documentation.

## Tech Stack

- **Express** for the REST API
- **MongoDB + Mongoose** for data storage
- **JWT** for authentication and protected routes
- **bcrypt** for password hashing
- **Cloudinary + Multer** for profile image uploads
- **Gemini API** for health analysis and dashboard insights
- **Swagger** for API documentation

## Project Setup

### Requirements

- Node.js
- MongoDB connection string
- Cloudinary account
- Gemini API key

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create a `.env` file inside the `server` folder and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
GEMINI_API_KEY=your_gemini_api_key
```

### Run the Server

```bash
npm run dev
```

The server runs on `http://localhost:5000` by default if `PORT` is not set.

## Folder Structure

```text
server/
├── config/
│   ├── cloudinaryConfig.js
│   ├── db.js
│   └── goalOptions.js
├── controllers/
│   ├── dashboardController.js
│   ├── healthController.js
│   └── userController.js
├── docs/
│   └── swagger.js
├── middleware/
│   ├── authMiddleware.js
│   └── uploadMiddleware.js
├── models/
│   ├── AIDashboardCache.js
│   ├── HealthRecord.js
│   └── User.js
├── routes/
│   ├── dashboardRoutes.js
│   ├── healthRoutes.js
│   └── userRoutes.js
├── services/
│   ├── aiController.js
│   └── aiDashboard.js
├── package.json
├── README.md
└── server.js
```

## What Each Folder Does

### `server.js`

Main entry point for the backend. It:

- loads environment variables with `dotenv`
- enables `cors`
- enables JSON and URL-encoded request parsing
- connects to MongoDB
- registers the API routes
- serves Swagger documentation at `/api-docs`
- handles 404 and global errors

### `config/`

- `db.js`: MongoDB connection setup
- `cloudinaryConfig.js`: Cloudinary configuration
- `goalOptions.js`: allowed goal values for users

### `controllers/`

Contains the main business logic:

- `userController.js`: register, login, profile actions, password updates, image upload/delete
- `healthController.js`: add health records, fetch user records, fetch latest record
- `dashboardController.js`: build dashboard metrics and AI summaries

### `routes/`

Defines the API endpoints and connects them to controllers:

- `userRoutes.js`
- `healthRoutes.js`
- `dashboardRoutes.js`

### `middleware/`

- `authMiddleware.js`: validates JWT tokens and attaches the decoded user to `req.user`
- `uploadMiddleware.js`: handles image uploads to Cloudinary and validates file type/size

### `models/`

- `User.js`: user schema
- `HealthRecord.js`: daily health record schema
- `AIDashboardCache.js`: AI dashboard cache to reduce repeated AI calls

### `services/`

- `aiController.js`: Gemini-based AI analysis for a single health record
- `aiDashboard.js`: Gemini-based AI insight and recommendation for the dashboard

### `docs/`

- `swagger.js`: Swagger schemas, responses, and endpoint definitions

## API Routes

Most protected routes require this header:

```http
Authorization: Bearer <token>
```

### User APIs

Base path: `/api/user`

- `POST /register`
  - Creates a new user account
  - Required fields: `name`, `email`, `password`, `age`, `weight`, `height`, `goal`

- `POST /login`
  - Logs in a user and returns a JWT token with user data

- `GET /profile`
  - Returns the current user's profile
  - Protected by JWT

- `PUT /update`
  - Updates the current user's profile
  - Protected by JWT

- `PUT /password`
  - Updates the current user's password
  - Protected by JWT

- `POST /upload-image`
  - Uploads a profile image to Cloudinary
  - Protected by JWT
  - Expects the file field name to be `image`

- `DELETE /delete-image`
  - Deletes the user's profile image
  - Protected by JWT

### Health APIs

Base path: `/api/health`

- `POST /add`
  - Adds a new health record and analyzes it with AI
  - Protected by JWT
  - Required fields: `sleepHours`, `waterIntake`, `steps`, `mood`, `foodQuality`

- `GET /my-records`
  - Returns all health records for the current user
  - Protected by JWT

- `GET /latest`
  - Returns the latest health record for the current user
  - Protected by JWT

### Dashboard API

Base path: `/api/dashboard`

- `GET /`
  - Returns dashboard metrics for the current user
  - Protected by JWT
  - Includes averages, consistency, trend, charts, latest record, history, and AI insight

## How the Backend Works

### User Registration

When a user registers:

1. The system checks whether the email already exists.
2. The password is hashed with `bcrypt`.
3. A new user document is created in MongoDB.

### User Login

When a user logs in:

1. The user is found by email.
2. The password is compared with the hashed password.
3. A JWT token is generated with the user's ID.

### Health Record Flow

When a user adds a health record:

1. Required fields are validated.
2. A baseline score is calculated from sleep, water, steps, and mood.
3. The data is sent to Gemini for AI analysis.
4. The final result is stored in `HealthRecord`.

### Dashboard Flow

When the dashboard is requested:

1. The latest health records are fetched.
2. Averages and trend values are calculated.
3. Gemini generates an insight and recommendation.
4. The AI result is cached in `AIDashboardCache` to reduce repeated calls.

## Important Notes

- Image uploads are limited to image files only and a maximum size of 5MB.
- Profile images are stored on Cloudinary, not inside the project.
- Protected routes will fail without a valid `Authorization` header.
- Swagger documentation is available at `/api-docs`.

## Quick Checks

- `GET /` to verify that the server is running
- `GET /api-docs` to open the API documentation
