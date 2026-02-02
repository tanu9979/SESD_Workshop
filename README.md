# Student Management System

A CRUD API for managing students built with Node.js, Express, TypeScript, and MongoDB using OOP architecture.

## Features

- Full CRUD Operations (Create, Read, Update, Delete)
- JWT Authentication with role-based access control
- Search & Filtering by name, email, course
- Sorting by any field
- Pagination
- Input Validation using Joi
- Clean OOP Architecture (Controllers - Services - Repositories)
- TypeScript for type safety

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/students
JWT_SECRET=your-secret-key
PORT=3000
```

3. Run the application:
```bash
npm run dev
```

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Students
- GET `/api/students` - Get all students with filters
- GET `/api/students/:id` - Get student by ID
- POST `/api/students` - Create new student (admin only)
- PUT `/api/students/:id` - Update student (admin only)
- DELETE `/api/students/:id` - Delete student (admin only)

## Query Examples

```
GET /api/students?search=john&course=CS&page=1&limit=10&sortBy=name&sortOrder=asc
```

## Request Examples

### Register Admin
```json
POST /api/auth/register
{
  "email": "admin@example.com",
  "password": "password123",
  "role": "admin"
}
```

### Create Student
```json
POST /api/students
Authorization: Bearer <token>
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 20,
  "course": "Computer Science"
}
```

## Technologies

- Node.js, Express.js, TypeScript
- MongoDB, Mongoose
- JWT, bcryptjs, Joi