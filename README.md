# School Portal Backend REST API

## Project Description

The School Portal Backend REST API is a backend application designed to help schools manage important academic records in a centralized and organized way. Many schools need a reliable system for handling student information, teacher records, subject assignments, and student enrollment. Without a proper system, these records may be stored manually, duplicated across files, or handled in a way that makes it difficult to update, search, and maintain accurate information. This project solves that problem by providing a structured REST API that allows users to create, view, update, delete, and connect school-related data through a relational database.

The application focuses on four main resources: Students, Teachers, Subjects, and Enrollments. The Students resource stores basic student information such as first name, last name, email address, and year level. The Teachers resource stores teacher information such as first name, last name, email address, and department. The Subjects resource stores academic subject details such as subject code, subject name, number of units, and the teacher assigned to that subject. The Enrollments resource connects students and subjects, allowing the system to track which students are enrolled in which subjects.

This project is practical because it reflects a common real-world school portal system. In an actual academic institution, administrators need to manage student profiles, assign teachers to subjects, and monitor subject enrollments. A backend API like this can serve as the foundation for a future frontend school portal, mobile application, or administrative dashboard. Instead of manually editing database records, users can interact with the system through clear API endpoints. This makes the application more organized, easier to test, and easier to expand in the future.

The system uses proper relational database design. One teacher can teach many subjects, while each subject belongs to one teacher. This is implemented as a one-to-many relationship between Teachers and Subjects. The system also includes a many-to-many relationship between Students and Subjects because one student can enroll in many subjects, and one subject can contain many students. This many-to-many relationship is handled through the Enrollment model, which works as a junction table between Students and Subjects.

The backend was built using Node.js, Express.js, Sequelize ORM, MySQL, and dotenv. Node.js provides the runtime environment for running JavaScript on the server. Express.js is used to create the API routes and handle HTTP requests. Sequelize is used as the Object-Relational Mapper, allowing the application to define database models, relationships, and queries using JavaScript. MySQL is used as the relational database management system. Dotenv is used to load environment variables from a `.env` file, keeping database credentials separate from the source code.

The project follows the MVC architecture. Models are stored in the `models/` directory and define the database tables. Controllers are stored in the `controllers/` directory and contain the business logic and database operations. Routes are stored in the `routes/` directory and only define URL paths that call controller functions. Middleware is stored in the `middleware/` directory and handles logging, undefined routes, and global errors. This structure keeps the project clean, organized, and easier to maintain.

The API includes full CRUD operations for Students, Teachers, and Subjects. It also includes relationship-specific endpoints for enrolling students in subjects, removing enrollments, listing all subjects of a student, and listing all students enrolled in a subject. The application includes input validation for POST requests, proper JSON error responses, a custom logger middleware, a 404 catch-all middleware, and a global error handler with exactly four parameters. Overall, this School Portal Backend REST API demonstrates core backend development skills, including REST API design, Sequelize modeling, MySQL database relationships, middleware usage, validation, error handling, environment configuration, documentation, and Postman testing.

## Tech Stack

| Technology | Version | Purpose |
|---|---:|---|
| Node.js | YOUR_NODE_VERSION | JavaScript runtime environment |
| Express.js | YOUR_EXPRESS_VERSION | Web framework for API routing |
| Sequelize | YOUR_SEQUELIZE_VERSION | ORM for MySQL database modeling and queries |
| MySQL | YOUR_MYSQL_VERSION | Relational database management system |
| mysql2 | YOUR_MYSQL2_VERSION | MySQL driver for Node.js |
| dotenv | YOUR_DOTENV_VERSION | Loads environment variables from `.env` |
| nodemon | YOUR_NODEMON_VERSION | Development tool for auto-restarting the server |

## Setup Instructions

### 1. Clone the repository

```bash
git https://github.com/Alpha-X43/School-portal.git
cd school-portal-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the MySQL database

Open MySQL and run:

```sql
CREATE DATABASE school_portal_db;
```

### 4. Configure environment variables

Create a `.env` file in the root folder.

Use `.env.example` as a guide:

```env
DB_NAME=school_portal_db
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
DB_DIALECT=mysql
PORT=3000
```

Replace `your_mysql_password` with your actual MySQL password.

### 5. Start the application

Start the server using:

```bash
npm start
```

Or, if the project includes `index.js`, you may also run:

```bash
node index.js
```

For development mode:

```bash
npm run dev
```

If the application starts successfully, the terminal should show:

```txt
Database synced successfully
Server running on port 3000
```

The API will run at:

```txt
http://localhost:3000
```

## Database Schema

### Students Table

Table name: `Students`

| Column | Sequelize Data Type | Constraints |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| firstName | STRING | Required, `allowNull: false` |
| lastName | STRING | Required, `allowNull: false` |
| email | STRING | Required, unique, `allowNull: false` |
| yearLevel | INTEGER | Required, `allowNull: false` |
| createdAt | DATE | Auto-generated by Sequelize |
| updatedAt | DATE | Auto-generated by Sequelize |

The Students table stores student information. Each student has a unique email address and a year level.

### Teachers Table

Table name: `Teachers`

| Column | Sequelize Data Type | Constraints |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| firstName | STRING | Required, `allowNull: false` |
| lastName | STRING | Required, `allowNull: false` |
| email | STRING | Required, unique, `allowNull: false` |
| department | STRING | Required, `allowNull: false` |
| createdAt | DATE | Auto-generated by Sequelize |
| updatedAt | DATE | Auto-generated by Sequelize |

The Teachers table stores teacher information. Each teacher has a unique email address and belongs to a department.

### Subjects Table

Table name: `Subjects`

| Column | Sequelize Data Type | Constraints |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| subjectCode | STRING | Required, unique, `allowNull: false` |
| subjectName | STRING | Required, `allowNull: false` |
| units | INTEGER | Required, `allowNull: false` |
| teacherId | INTEGER | Required, foreign key referencing Teachers |
| createdAt | DATE | Auto-generated by Sequelize |
| updatedAt | DATE | Auto-generated by Sequelize |

The Subjects table stores subject information. Each subject belongs to one teacher through the `teacherId` foreign key.

### Enrollments Table

Table name: `Enrollments`

| Column | Sequelize Data Type | Constraints |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| studentId | INTEGER | Required, foreign key referencing Students |
| subjectId | INTEGER | Required, foreign key referencing Subjects |
| createdAt | DATE | Auto-generated by Sequelize |
| updatedAt | DATE | Auto-generated by Sequelize |

The Enrollments table is a junction table that connects Students and Subjects. It allows a many-to-many relationship between students and subjects.

## Relationship Diagram

```txt
Teachers
   |
   | 1 to many
   v
Subjects

Students ---- Enrollments ---- Subjects
        many-to-many
```

## Relationships

### Teacher and Subject

One teacher can teach many subjects, but each subject belongs to only one teacher.

```txt
Teacher.hasMany(Subject)
Subject.belongsTo(Teacher)
```

This is the one-to-many relationship in the system.

### Student and Subject

One student can enroll in many subjects, and one subject can have many students.

```txt
Student.belongsToMany(Subject, through: Enrollment)
Subject.belongsToMany(Student, through: Enrollment)
```

This is the many-to-many relationship in the system.

### Enrollment

Each enrollment record connects one student to one subject.

```txt
Enrollment.belongsTo(Student)
Enrollment.belongsTo(Subject)
```

## API Reference

### Root Endpoint

| Method | Path | Request Body | Example Response |
|---|---|---|---|
| GET | `/` | None | `{ "success": true, "message": "School Portal API is running" }` |

### Student Endpoints

| Method | Path | Request Body | Example Response |
|---|---|---|---|
| GET | `/students` | None | `{ "success": true, "data": [] }` |
| GET | `/students/:id` | None | `{ "success": true, "data": { "id": 1, "firstName": "Ford", "lastName": "Tawac", "email": "ford.student@example.com", "yearLevel": 2 } }` |
| POST | `/students` | `{ "firstName": "Ford", "lastName": "Tawac", "email": "ford.student@example.com", "yearLevel": 2 }` | `{ "success": true, "data": { "id": 1, "firstName": "Ford", "lastName": "Tawac", "email": "ford.student@example.com", "yearLevel": 2 } }` |
| PUT | `/students/:id` | `{ "firstName": "Ford Updated", "lastName": "Tawac", "email": "ford.updated@example.com", "yearLevel": 3 }` | `{ "success": true, "data": { "id": 1, "firstName": "Ford Updated", "lastName": "Tawac", "email": "ford.updated@example.com", "yearLevel": 3 } }` |
| DELETE | `/students/:id` | None | `{ "success": true, "message": "Student deleted successfully" }` |

### Teacher Endpoints

| Method | Path | Request Body | Example Response |
|---|---|---|---|
| GET | `/teachers` | None | `{ "success": true, "data": [] }` |
| GET | `/teachers/:id` | None | `{ "success": true, "data": { "id": 1, "firstName": "Juan", "lastName": "Dela Cruz", "email": "juan.teacher@example.com", "department": "Computer Engineering" } }` |
| POST | `/teachers` | `{ "firstName": "Juan", "lastName": "Dela Cruz", "email": "juan.teacher@example.com", "department": "Computer Engineering" }` | `{ "success": true, "data": { "id": 1, "firstName": "Juan", "lastName": "Dela Cruz", "email": "juan.teacher@example.com", "department": "Computer Engineering" } }` |
| PUT | `/teachers/:id` | `{ "firstName": "Juan Updated", "lastName": "Dela Cruz", "email": "juan.updated@example.com", "department": "Computer Engineering" }` | `{ "success": true, "data": { "id": 1, "firstName": "Juan Updated", "lastName": "Dela Cruz", "email": "juan.updated@example.com", "department": "Computer Engineering" } }` |
| DELETE | `/teachers/:id` | None | `{ "success": true, "message": "Teacher deleted successfully" }` |

### Subject Endpoints

| Method | Path | Request Body | Example Response |
|---|---|---|---|
| GET | `/subjects` | None | `{ "success": true, "data": [] }` |
| GET | `/subjects/:id` | None | `{ "success": true, "data": { "id": 1, "subjectCode": "CPE114", "subjectName": "Software Design", "units": 3, "teacherId": 1 } }` |
| POST | `/subjects` | `{ "subjectCode": "CPE114", "subjectName": "Software Design", "units": 3, "teacherId": 1 }` | `{ "success": true, "data": { "id": 1, "subjectCode": "CPE114", "subjectName": "Software Design", "units": 3, "teacherId": 1 } }` |
| PUT | `/subjects/:id` | `{ "subjectCode": "CPE115", "subjectName": "Updated Software Design", "units": 3, "teacherId": 1 }` | `{ "success": true, "data": { "id": 1, "subjectCode": "CPE115", "subjectName": "Updated Software Design", "units": 3, "teacherId": 1 } }` |
| DELETE | `/subjects/:id` | None | `{ "success": true, "message": "Subject deleted successfully" }` |

### Enrollment and Relationship Endpoints

| Method | Path | Request Body | Example Response |
|---|---|---|---|
| POST | `/students/:studentId/subjects/:subjectId` | None | `{ "success": true, "data": { "id": 1, "studentId": 1, "subjectId": 1 } }` |
| DELETE | `/students/:studentId/subjects/:subjectId` | None | `{ "success": true, "message": "Enrollment removed successfully" }` |
| GET | `/students/:studentId/subjects` | None | `{ "success": true, "data": [] }` |
| GET | `/subjects/:subjectId/students` | None | `{ "success": true, "data": [] }` |

## Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource successfully created |
| 400 | Invalid input or validation error |
| 404 | Record or route not found |
| 500 | Internal server error |

## Error Responses

### 400 Validation Error

Returned when required fields are missing or invalid.

```json
{
  "success": false,
  "message": "firstName, lastName, email, and yearLevel are required"
}
```

### 400 Duplicate Enrollment Error

Returned when a student is already enrolled in a subject.

```json
{
  "success": false,
  "message": "Student is already enrolled in this subject"
}
```

### 404 Student Not Found

```json
{
  "success": false,
  "message": "Student not found"
}
```

### 404 Teacher Not Found

```json
{
  "success": false,
  "message": "Teacher not found"
}
```

### 404 Subject Not Found

```json
{
  "success": false,
  "message": "Subject not found"
}
```

### 404 Enrollment Not Found

```json
{
  "success": false,
  "message": "Enrollment not found"
}
```

### 404 Route Not Found

Returned when the requested API endpoint does not exist.

```json
{
  "success": false,
  "message": "Route not found"
}
```

### 500 Server Error

Returned when an unexpected server error occurs.

```json
{
  "success": false,
  "message": "Server error"
}
```

## Postman Collection

The Postman collection is located at:

```txt
/docs/postman_collection.json
```

The collection includes one request for every endpoint in the API. The requests are organized into folders by resource:

```txt
School Portal API
├── Students
├── Teachers
├── Subjects
└── Enrollments
```

Each request includes a short description explaining what the request tests.

## Project Structure

```txt
school-portal-api/
│
├── config/
│   └── database.js
│
├── controllers/
│   ├── studentController.js
│   ├── teacherController.js
│   ├── subjectController.js
│   └── enrollmentController.js
│
├── models/
│   ├── index.js
│   ├── Student.js
│   ├── Teacher.js
│   ├── Subject.js
│   └── Enrollment.js
│
├── routes/
│   ├── studentRoutes.js
│   ├── teacherRoutes.js
│   ├── subjectRoutes.js
│   └── enrollmentRoutes.js
│
├── middleware/
│   ├── logger.js
│   ├── notFound.js
│   └── errorHandler.js
│
├── docs/
│   └── postman_collection.json
│
├── .env.example
├── .gitignore
├── index.js
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Security Notes

The `.env` file is not included in the repository because it contains private database credentials. The `.gitignore` file includes `.env` and `node_modules` to prevent sensitive information and dependency folders from being committed. Developers should create their own `.env` file using `.env.example` as a guide.

## Testing the API

Before testing the relationship endpoints, create records in this order:

```txt
1. Create a teacher
2. Create a subject using the teacherId
3. Create a student
4. Enroll the student in the subject
5. Test the relationship endpoints
```

Recommended test order:

```txt
POST /teachers
POST /subjects
POST /students
POST /students/:studentId/subjects/:subjectId
GET /students/:studentId/subjects
GET /subjects/:subjectId/students
```
