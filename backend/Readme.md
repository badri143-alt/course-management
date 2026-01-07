Course Management System – Server

This is the backend server for the Course Management System built using Node.js, Express, SQLite, and JWT authentication.
It provides APIs for user authentication and course management.

Tech Stack

* Node.js
* Express.js
* SQLite3
* JWT (Authentication)
* bcrypt / bcryptjs (Password hashing)
* dotenv
* CORS


**Folder Structure**

server/
├── db/
│   └── database.js
├── middleware/
│   └── authMiddleware.js
├── routes/
│   ├── auth/
│   │   ├── login.js
│   │   └── register.js
│   └── courses.js
├── database.sqlite
├── server.js
├── .env
├── package.json
└── README.md


# setup instructions
1️⃣ Install dependencies
npm install

2️⃣ Create .env file
Create a .env file in the server folder:

JWT_SECRET=secretkey
PORT=5000

3️⃣ Start the server
node server.js

or (if nodemon installed):
nodemon server.js

Server will run on
http://localhost:5000

# Database

Database: SQLite
File: database.sqlite
Tables auto-created on server start:
**users**
**courses**

# Authentication APIs

**Register User**

POST
/api/auth/register


Body (JSON):

{
  "name": "Badrinath",
  "email": "badrinath@gmail.com",
  "password": "123456"
}

# Login User

POST
/api/auth/login


Body (JSON):

{
  "email": "badrinath@gmail.com",
  "password": "123456"
}


Response:

{
  "token": "JWT_TOKEN"
}

# Course APIs

# Get All Courses


GET
/api/courses

Add Course

POST
/api/courses


Headers:

Authorization: Bearer <JWT_TOKEN>


Body:

{
  "name": "React Basics",
  "description": "Introduction to React",
  "instructor": "Badrinath"
}

Delete Course

DELETE
/api/course/:id


Headers:

Authorization: Bearer <JWT_TOKEN>

**Security**

### Passwords are hashed using bcrypt
### JWT-based authentication
### Protected routes using middleware

 **Tested With**

* Postman
* Browser fetch API
* React frontend



# Author
surasetty Badrinath