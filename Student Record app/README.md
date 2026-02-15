# Student Records App - MERN Stack

A complete full-stack Student Records Management System built with MongoDB, Express.js, React.js, and Node.js.

## Features

- ✅ Add new student records
- ✅ View all students in a table
- ✅ Edit existing student information
- ✅ Delete student records
- ✅ Form validation
- ✅ Success/Error notifications
- ✅ Responsive design
- ✅ Clean and modern UI

## Project Structure

```
Student Record app/
├── backend/
│   ├── models/
│   │   └── Student.js          # Student mongoose model
│   ├── routes/
│   │   └── studentRoutes.js    # API routes for CRUD operations
│   ├── .env                    # Environment variables (create this)
│   ├── .gitignore
│   ├── package.json
│   └── server.js               # Express server entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js       # Navigation component
│   │   │   ├── StudentList.js  # List all students
│   │   │   └── StudentForm.js  # Add/Edit form
│   │   ├── App.js              # Main app component with routing
│   │   ├── App.css             # Styles
│   │   ├── index.js            # React entry point
│   │   └── index.css           # Global styles
│   ├── .gitignore
│   └── package.json
│
└── README.md                   # This file
```

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** (comes with Node.js) or **yarn**

## Installation & Setup

### Step 1: Install MongoDB

1. Download and install MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service:
   - **Windows**: MongoDB should start automatically as a service
   - **Mac/Linux**: Run `mongod` in terminal
3. Verify MongoDB is running by opening MongoDB Compass or running `mongosh` in terminal

### Step 2: Setup Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory:
   ```bash
   # Windows (PowerShell)
   New-Item .env
   
   # Mac/Linux
   touch .env
   ```

4. Add the following content to `.env`:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/student-records
   ```

5. Start the backend server:
   ```bash
   # Using npm start
   npm start
   
   # OR using nodemon (for development with auto-restart)
   npm run dev
   ```

   You should see:
   ```
   ✅ MongoDB connected successfully
   🚀 Server is running on port 5000
   ```

### Step 3: Setup Frontend

1. Open a **new terminal window** and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

   The app will automatically open in your browser at `http://localhost:3000`

## API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/students` | Add a new student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get a single student by ID |
| PUT | `/api/students/:id` | Update a student by ID |
| DELETE | `/api/students/:id` | Delete a student by ID |

### Example API Request

```bash
# Add a new student
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "rollNo": "CS2023001",
    "department": "Computer Science",
    "year": 2,
    "email": "john.doe@example.com"
  }'
```

## Student Model Schema

```javascript
{
  name: String (required),
  rollNo: String (required, unique),
  department: String (required),
  year: Number (required, 1-5),
  email: String (optional),
  createdAt: Date (auto-generated)
}
```

## Usage

1. **View All Students**: Navigate to the home page (`/`) to see all student records in a table.

2. **Add New Student**: 
   - Click "Add New Student" button or navigate to `/add`
   - Fill in the required fields (Name, Roll No, Department, Year)
   - Optionally add an email address
   - Click "Add Student"

3. **Edit Student**:
   - Click the "Edit" button next to any student in the table
   - Modify the fields as needed
   - Click "Update Student"

4. **Delete Student**:
   - Click the "Delete" button next to any student
   - Confirm the deletion in the popup dialog

## Troubleshooting

### MongoDB Connection Issues

- **Error**: "MongoDB connection error"
- **Solution**: 
  - Ensure MongoDB is installed and running
  - Check if MongoDB service is started (Windows: Services app)
  - Verify the connection string in `.env` file
  - Try connecting with MongoDB Compass to test the connection

### Port Already in Use

- **Error**: "Port 5000 already in use" (Backend)
- **Solution**: 
  - Change the PORT in `.env` file to another port (e.g., 5001)
  - Update the API URL in frontend components if you change the port

- **Error**: "Port 3000 already in use" (Frontend)
- **Solution**: 
  - React will automatically suggest using another port
  - Or stop the process using port 3000

### CORS Issues

- If you encounter CORS errors, ensure:
  - Backend has `cors` middleware enabled (already configured)
  - Frontend is making requests to the correct backend URL

### Module Not Found Errors

- Run `npm install` in both `backend` and `frontend` directories
- Delete `node_modules` and `package-lock.json`, then run `npm install` again

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **dotenv** - Environment variable management
- **cors** - Cross-Origin Resource Sharing

### Frontend
- **React.js** - UI library
- **React Router DOM** - Routing
- **Axios** - HTTP client
- **CSS3** - Styling

## Development Commands

### Backend
```bash
cd backend
npm install          # Install dependencies
npm start            # Start server (production)
npm run dev          # Start server with nodemon (development)
```

### Frontend
```bash
cd frontend
npm install          # Install dependencies
npm start            # Start development server
npm run build        # Build for production
```

## License

This project is open source and available for educational purposes.

## Author

Created as a MERN stack learning project.

---

**Happy Coding! 🚀**
