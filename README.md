# AI-Based Employee Performance Analytics & Recommendation System

This is a B.Tech ESE MERN stack project that manages employee records, tracks performance, ranks employees, and generates AI-based HR recommendations using OpenRouter.

## Tech Stack

Frontend:
- React + Vite
- Tailwind CSS
- Axios
- React Router DOM

Backend:
- Node.js
- Express.js
- MongoDB Atlas + Mongoose
- JWT Authentication
- bcryptjs

AI:
- OpenRouter API

Deployment:
- GitHub
- Render
- MongoDB Atlas

## Folder Structure

```text
employee-ai-system/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axiosInstance.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── AIRecommendations.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EditEmployee.jsx
│   │   │   ├── EmployeeForm.jsx
│   │   │   ├── EmployeeList.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── aiController.js
│   │   │   ├── authController.js
│   │   │   └── employeeController.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   └── errorMiddleware.js
│   │   ├── models/
│   │   │   ├── Employee.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── aiRoutes.js
│   │   │   ├── authRoutes.js
│   │   │   └── employeeRoutes.js
│   │   └── app.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── README.md
```

## Local Setup

### 1. Open Project Folder

```powershell
cd "C:\Users\Kunal\OneDrive\Documents\New project\employee-ai-system"
```

### 2. Run Backend

```powershell
cd backend
npm.cmd install
npm.cmd run dev
```

Backend runs on:

```text
http://localhost:5000
```

### 3. Run Frontend

Open another terminal:

```powershell
cd "C:\Users\Kunal\OneDrive\Documents\New project\employee-ai-system\frontend"
npm.cmd install
npm.cmd run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=openrouter/free
FRONTEND_URL=http://localhost:5173
```

For deployed frontend, create `frontend/.env`:

```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```

## API Routes

### Auth APIs

```text
POST /api/auth/signup
POST /api/auth/login
```

### Employee APIs

```text
POST   /api/employees
GET    /api/employees
GET    /api/employees/search
GET    /api/employees/:id
PUT    /api/employees/:id
DELETE /api/employees/:id
```

### AI API

```text
POST /api/ai/recommend
```

## Thunder Client Testing Guide

### Signup

Method:

```text
POST
```

URL:

```text
http://localhost:5000/api/auth/signup
```

Body JSON:

```json
{
  "name": "Kunal Sahu",
  "email": "kunal@example.com",
  "password": "123456"
}
```

### Login

URL:

```text
http://localhost:5000/api/auth/login
```

Body JSON:

```json
{
  "email": "kunal@example.com",
  "password": "123456"
}
```

Copy the token from the response.

### Add Employee

URL:

```text
http://localhost:5000/api/employees
```

Header:

```text
Authorization: Bearer YOUR_TOKEN
```

Body JSON:

```json
{
  "employeeName": "Aman Sharma",
  "email": "aman@example.com",
  "department": "Engineering",
  "skills": ["React", "Node.js", "MongoDB"],
  "performanceScore": 88,
  "yearsOfExperience": 3
}
```

### Get Employees

```text
GET http://localhost:5000/api/employees
```

Header:

```text
Authorization: Bearer YOUR_TOKEN
```

### Search Employees

```text
GET http://localhost:5000/api/employees/search?department=Engineering
GET http://localhost:5000/api/employees/search?skill=React
GET http://localhost:5000/api/employees/search?minScore=80
```

### AI Recommendation

```text
POST http://localhost:5000/api/ai/recommend
```

Header:

```text
Authorization: Bearer YOUR_TOKEN
```

Body:

```text
Empty
```

## MongoDB Atlas Setup

1. Go to MongoDB Atlas.
2. Create a free M0 cluster.
3. Create a database user.
4. Add IP access `0.0.0.0/0`.
5. Copy the connection string.
6. Add database name before query parameters:

```text
mongodb+srv://username:password@cluster-url/employee_ai_system?appName=cluster-name
```

## OpenRouter Setup

1. Go to OpenRouter.
2. Create an account.
3. Go to API Keys.
4. Create a new key.
5. Paste it in `backend/.env`:

```env
OPENROUTER_API_KEY=your_key_here
OPENROUTER_MODEL=openrouter/free
```

## Render Deployment

### Backend Deployment

1. Push project to GitHub.
2. Open Render.
3. Click **New +**.
4. Select **Web Service**.
5. Connect GitHub repository.
6. Root directory:

```text
backend
```

7. Build command:

```text
npm install
```

8. Start command:

```text
npm start
```

9. Add environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret
OPENROUTER_API_KEY=your_openrouter_key
OPENROUTER_MODEL=openrouter/free
FRONTEND_URL=https://your-frontend-url.onrender.com
```

10. Click **Deploy Web Service**.

### Frontend Deployment

1. Render → **New +**.
2. Select **Static Site**.
3. Connect same GitHub repo.
4. Root directory:

```text
frontend
```

5. Build command:

```text
npm install && npm run build
```

6. Publish directory:

```text
dist
```

7. Add environment variable:

```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```

8. Click **Deploy Static Site**.

9. Add a React Router rewrite in Render:

```text
Source: /*
Destination: /index.html
Action: Rewrite
```

This is required because React Router pages like `/login` and `/employees` are handled by the browser, not by separate HTML files.

## GitHub Commands

Run from project root:

```powershell
git init
git add .
git commit -m "Initial MERN AI employee analytics project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/employee-ai-system.git
git push -u origin main
```

## Viva Questions and Answers

1. What is the objective of this project?
Answer: To analyze employee performance and generate AI-based HR recommendations such as rankings, promotion suggestions, training plans, and feedback.

2. Why did you use MERN stack?
Answer: MERN provides a full JavaScript-based development flow using MongoDB, Express, React, and Node.js.

3. What is JWT?
Answer: JWT is a token used to securely verify logged-in users for protected APIs.

4. Why is bcrypt used?
Answer: bcrypt hashes passwords so plain passwords are never stored in the database.

5. What is Mongoose?
Answer: Mongoose is an ODM library that connects Node.js with MongoDB and provides schemas and validation.

6. How does AI recommendation work?
Answer: Employee data is collected from MongoDB, converted into a prompt, and sent to OpenRouter. The AI returns rankings, promotion advice, training suggestions, and feedback.

7. What is a protected route?
Answer: A route that can be accessed only when the user has a valid JWT token.

8. How do you prevent duplicate employee emails?
Answer: Mongoose indexes and controller-level duplicate handling prevent duplicate email records per user.

9. Why use Axios?
Answer: Axios makes HTTP requests from React to the backend APIs.

10. What are future enhancements?
Answer: Charts, role-based access, CSV export, attendance integration, and department-wise analytics.

## PDF Report Structure

1. Title Page
2. Certificate
3. Acknowledgement
4. Abstract
5. Introduction
6. Problem Statement
7. Objectives
8. Existing System
9. Proposed System
10. Software and Hardware Requirements
11. System Architecture
12. Database Design
13. Module Description
14. API Description
15. AI Integration
16. Screenshots
17. Testing
18. Deployment
19. Future Scope
20. Conclusion
21. References

## Screenshots Checklist

- Signup page
- Login page
- Dashboard
- Add employee form
- Employee list
- Search/filter result
- Edit employee page
- AI recommendation page
- Thunder Client signup test
- Thunder Client employee API test
- Thunder Client AI API test
- MongoDB Atlas collections
- Render backend deployment
- Render frontend deployment

## Future Enhancements

- Department-wise charts
- Admin and manager roles
- CSV import/export
- Attendance-based performance calculation
- Email report generation
- PDF report download
