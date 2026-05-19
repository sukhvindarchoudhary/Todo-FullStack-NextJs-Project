# MERN Todo App

A full-stack Todo application built with MongoDB, Express, React (Next.js), and Node.js.

## 🚀 Features

- ✅ Create, Read, Update, Delete (CRUD) todos
- ✅ Mark todos as completed/active
- ✅ Set priority levels (Low, Medium, High)
- ✅ Filter todos (All, Active, Completed)
- ✅ Task descriptions
- ✅ Beautiful responsive UI with Tailwind CSS
- ✅ Real-time updates
- ✅ MongoDB persistence

## 📋 Tech Stack

### Frontend
- **Next.js 16** - React framework
- **React 19** - UI library
- **Tailwind CSS** - Styling
- **Axios** - HTTP client

### Backend
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM

## 🛠️ Project Structure

```
todoapp/
├── server/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── models/
│   │   └── Todo.js               # Todo schema
│   ├── controllers/
│   │   └── todoController.js      # Business logic
│   ├── routes/
│   │   └── todoRoutes.js          # API routes
│   └── index.js                  # Express server entry
├── app/
│   ├── page.tsx                  # Main Todo UI
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── .env.local                    # Environment variables
├── package.json                  # Dependencies
└── README.md                     # Documentation
```

## 📦 Installation

### Prerequisites
- Node.js (v16+)
- MongoDB running locally or connection string

### Setup Steps

1. **Clone or navigate to project:**
   ```bash
   cd todoapp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment:**
   - Edit `.env.local` file
   - Set your MongoDB connection string:
     ```
     MONGODB_URI=mongodb://localhost:27017/todoapp
     PORT=5000
     NEXT_PUBLIC_API_URL=http://localhost:5000/api
     ```

4. **Start MongoDB:**
   ```bash
   # Make sure MongoDB is running on your system
   # Default: mongodb://localhost:27017
   ```

5. **Run the application:**
   ```bash
   npm run dev
   ```

   This starts both:
   - Backend server on `http://localhost:5000`
   - Frontend on `http://localhost:3000`

## 🔌 API Endpoints

### Base URL: `http://localhost:5000/api`

#### Get All Todos
```
GET /todos
```
Response: Array of todos

#### Get Single Todo
```
GET /todos/:id
```

#### Create Todo
```
POST /todos
Body: {
  "title": "string (required)",
  "description": "string (optional)",
  "priority": "low|medium|high"
}
```

#### Update Todo (Full)
```
PUT /todos/:id
Body: {
  "title": "string",
  "description": "string",
  "completed": boolean,
  "priority": "low|medium|high"
}
```

#### Patch Todo (Partial)
```
PATCH /todos/:id
Body: {
  "completed": boolean  // Only update what's needed
}
```

#### Delete Todo
```
DELETE /todos/:id
```

## 💾 MongoDB Schema

```javascript
{
  title: String (required, max: 100),
  description: String (max: 500),
  completed: Boolean (default: false),
  priority: String (enum: ['low', 'medium', 'high'], default: 'medium'),
  createdAt: DateTime,
  updatedAt: DateTime
}
```

## 🎨 Features Implemented

### Frontend Features
- Real-time todo creation
- Edit todos with smooth UX
- Delete todos
- Toggle completion status
- Filter by status (All, Active, Completed)
- Priority level indicators
- Task statistics dashboard
- Error handling and loading states
- Responsive design

### Backend Features
- RESTful API with Express
- MongoDB persistence with Mongoose
- Complete CRUD operations
- Error handling middleware
- Input validation
- CORS enabled
- Mongoose schema validation

## 🚀 Running in Development

```bash
# Start both frontend and backend
npm run dev

# Or run individually:
npm run dev:frontend    # Frontend only (port 3000)
npm run dev:backend     # Backend only (port 5000)
```

## 📦 Building for Production

```bash
npm run build
npm run start
```

## 🧪 Testing the API

You can use Postman or cURL to test the API:

```bash
# Get all todos
curl http://localhost:5000/api/todos

# Create a todo
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn MERN","priority":"high"}'

# Update a todo
curl -X PUT http://localhost:5000/api/todos/[ID] \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn MERN Stack","completed":true}'

# Delete a todo
curl -X DELETE http://localhost:5000/api/todos/[ID]
```

## 🐛 Troubleshooting

### Backend not connecting to MongoDB
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env.local`
- Verify MongoDB is accessible on your network

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check CORS is enabled in `server/index.js`
- Verify `NEXT_PUBLIC_API_URL` in `.env.local`

### Port already in use
- Change port in `.env.local` for backend
- Or kill existing process on that port

## 📝 License

MIT

## 👨‍💻 Author

Built with ❤️ using MERN Stack
