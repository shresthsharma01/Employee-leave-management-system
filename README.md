# Employee Leave Management System (ELMS)

## 📌 Project Overview

Employee Leave Management System (ELMS) is a backend application developed using NestJS, TypeORM, and PostgreSQL. It allows employees to apply for leaves, track leave requests, and enables HR/Admin to manage and review leave applications efficiently.

The system follows a layered architecture and implements authentication, authorization, validation, and proper error handling to ensure security and maintainability.

---

## 🚀 Features

### Authentication

* Employee Registration
* Employee Login
* JWT-Based Authentication
* Password Encryption using bcrypt

### Employee Features

* View Profile
* Update Profile
* Apply for Leave
* View Own Leave Requests
* View Leave Details
* Cancel Pending Leave Requests
* View Notifications

### HR/Admin Features

* View All Employees
* View Employee Details
* Create Employee
* Update Employee
* Delete Employee
* View All Leave Requests
* Approve Leave Requests
* Reject Leave Requests
* Filter and Paginate Data

---

## 🛠️ Tech Stack

* Framework: NestJS
* Language: TypeScript
* Database: PostgreSQL (Aiven)
* ORM: TypeORM
* Authentication: JWT (JSON Web Token)
* Password Hashing: bcrypt
* API Testing: Postman
* Environment Management: dotenv

---

## 📂 Project Structure

src/
├── auth/
├── employee/
├── leave/
├── admin/
├── notification/
├── common/
├── entities/
├── dto/
├── guards/
├── decorators/
├── app.module.ts
└── main.ts

---

## 🏗️ Architecture

Controller → Service → Repository → PostgreSQL Database

* Controller: Handles HTTP requests and responses.
* Service: Contains business logic.
* Repository: Interacts with the database using TypeORM.
* Database: Stores employees and leave records.

---

## 👥 Roles

### Employee

* Manage profile
* Apply for leave
* View personal leave history
* Cancel pending requests

### HR

* Review leave requests
* Approve or reject leaves
* View employee records

### Admin

* Manage employees
* Manage leave requests
* Access all system functionalities

---

## 📊 Leave Status

* PENDING
* APPROVED
* REJECTED
* CANCELLED

---

## 🔒 Business Rules

* One employee can submit multiple leave requests.
* Employees cannot apply for overlapping leave periods.
* Only HR and Admin can approve or reject leave requests.
* Employees can only access their own leave records.
* Only pending leave requests can be cancelled.
* Approved or rejected requests cannot be modified.
* Every action is recorded with timestamps for auditing.

---

## 📌 API Modules

### Auth Module

* POST /auth/register
* POST /auth/login

### Employee Module

* GET /employee/profile
* PUT /employee/profile

### Leave Module

* POST /leave
* GET /leave
* GET /leave/:id
* PATCH /leave/:id/cancel

### Admin Module

* GET /admin/employees
* GET /admin/employees/:id
* POST /admin/employees
* PUT /admin/employees/:id
* DELETE /admin/employees/:id
* GET /admin/leaves
* PATCH /admin/leaves/:id/approve
* PATCH /admin/leaves/:id/reject

---

## 📄 Environment Variables

Create a `.env` file and add the following:

```env
PORT=3000

DB_HOST=
DB_PORT=
DB_USERNAME=
DB_PASSWORD=
DB_NAME=

JWT_SECRET=
JWT_EXPIRES_IN=
```

---

## ⚙️ Installation

```bash
# Clone repository
git clone <repository-url>

# Install dependencies
npm install

# Run application
npm run start:dev
```

---

## 🧪 Testing

API testing can be performed using Postman.

Example:

```http
POST /auth/login
POST /leave
GET /leave
PATCH /leave/:id/cancel
```

---

## 🎯 Future Enhancements

* Email Notifications
* Leave Balance Management
* Dashboard and Analytics
* File Upload for Documents
* Reporting and Export Functionality

---

## 📜 License

This project is developed for learning purposes and demonstrates the implementation of a secure and scalable Employee Leave Management System using NestJS and PostgreSQL.
