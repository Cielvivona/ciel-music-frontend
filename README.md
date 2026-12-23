# Ciel Music — Frontend

A web application designed to explore artists, manage discographies, and discover music information through the MusicBrainz API.

Final project for the Full Stack JavaScript course at BIOS — 2026.

## Technologies

- React
- Vite
- React Router
- React Hook Form
- Zod
- TypeScript (strict mode)
- CSS
- JWT Authentication

## Features

- User registration and authentication.
- JWT-based authentication.
- Session management using AuthContext and localStorage.
- Protected routes.
- Complete CRUD operations for artists and albums.
- Artist discovery through MusicBrainz.
- Music library with album covers, discographies, and tracklists.
- Album release dates and track durations.
- Form validation and backend error handling.
- Loading states and error messages.
- Custom 404 page.
- Responsive user interface.

## Installation and Setup

### 1. Clone the repository

Clone this repository to your local machine.

### 2. Install dependencies

`npm install`

### 3. Configure environment variables

Copy `.env.example` to `.env` and configure the following variable:

`VITE_API_URL=http://127.0.0.1:3000`

### 4. Start the backend

Make sure the Ciel Music API is running on port 3000.

### 5. Start the frontend

`npm run dev`

The application will be available at:

http://localhost:5173

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server. |
| `npm run build` | Creates a production build. |
| `npm run lint` | Checks code quality using ESLint. |
| `npm run typecheck` | Checks TypeScript types without emitting files. |
| `npm run preview` | Previews the production build locally. |

## Backend Repository

https://github.com/Cielvivona/ciel-music-api

The backend is a REST API built with TypeScript, Express, PostgreSQL, Prisma ORM, Zod and JWT authentication.