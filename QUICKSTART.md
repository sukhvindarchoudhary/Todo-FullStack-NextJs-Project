# Quick Start Guide for MERN Todo App

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** v16+ installed
- **MongoDB** running locally (or have a connection string)

### 2. Installation (Already Done ✅)
```bash
npm install
```

### 3. Configure MongoDB

Edit `.env.local`:
```
# Local MongoDB
MONGODB_URI=mongodb://localhost:27017/todoapp

# Remote MongoDB (e.g., MongoDB Atlas)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todoapp

PORT=5000
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 4. Start MongoDB

**Windows (if installed as service):**
```bash
net start MongoDB
```

**Or run mongod directly:**
```bash
mongod
```

**Docker (optional):**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 5. Run the Application

```bash
npm run dev
```

This starts:
- 🔴 **Backend**: `http://localhost:5000/api`
- 🔵 **Frontend**: `http://localhost:3000`

### 6. Open in Browser
Go to: **`http://localhost:3000`**

## 📝 Backend API Endpoints

All endpoints start with: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/todos` | Get all todos |
| GET | `/todos/:id` | Get single todo |
| POST | `/todos` | Create new todo |
| PUT | `/todos/:id` | Full update |
| PATCH | `/todos/:id` | Partial update |
| DELETE | `/todos/:id` | Delete todo |

## 💻 Testing the API (Using Postman or cURL)

### Create a Todo
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","priority":"high","description":"Milk, eggs, bread"}'
```

### Get All Todos
```bash
curl http://localhost:5000/api/todos
```

### Update Todo
```bash
curl -X PUT http://localhost:5000/api/todos/[COPY_ID_FROM_RESPONSE] \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated task","completed":true}'
```

### Mark as Complete (PATCH)
```bash
curl -X PATCH http://localhost:5000/api/todos/[ID] \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
```

### Delete Todo
```bash
curl -X DELETE http://localhost:5000/api/todos/[ID]
```

## 🎯 Frontend Features

✅ **Add Todos** - Create new tasks with title, description, and priority
✅ **View Todos** - See all tasks with beautiful UI
✅ **Edit Todos** - Update task details
✅ **Delete Todos** - Remove completed or unwanted tasks
✅ **Mark Complete** - Check off completed tasks
✅ **Filter** - View All, Active, or Completed tasks
✅ **Statistics** - See total, completed, and active task counts
✅ **Priority Levels** - Low, Medium, High indicators
✅ **Error Handling** - User-friendly error messages

## 🔧 Backend Structure

```
server/
├── config/db.js                    # MongoDB connection
├── models/Todo.js                  # Mongoose schema
├── controllers/todoController.js    # CRUD logic
├── routes/todoRoutes.js            # Express routes
└── index.js                        # Server entry point
```

## 📊 Database Schema

```javascript
Todo {
  _id: ObjectId,
  title: String (required, max 100),
  description: String (max 500),
  completed: Boolean (default: false),
  priority: 'low' | 'medium' | 'high',
  createdAt: DateTime,
  updatedAt: DateTime
}
```

## 🐛 Troubleshooting

### Error: "Failed to load todos. Is the backend running?"
- Make sure backend is running: `npm run dev:backend`
- Check port 5000 is not blocked
- Verify `NEXT_PUBLIC_API_URL` is set correctly

### Error: "MongoDB connection failed"
- Start MongoDB: `mongod` or `net start MongoDB`
- Check connection string in `.env.local`
- If using local MongoDB, ensure it's running on port 27017

### Port Already in Use
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (replace PID)
taskkill /PID [PID] /F
```

## 📚 Project Files

- **Frontend**: `app/page.tsx` - Main React component
- **Backend**: `server/index.js` - Express server
- **Models**: `server/models/Todo.js` - Database schema
- **Controllers**: `server/controllers/todoController.js` - Business logic
- **Routes**: `server/routes/todoRoutes.js` - API endpoints
- **Config**: `server/config/db.js` - MongoDB setup
- **Environment**: `.env.local` - Configuration

## 🎨 Technologies

**Frontend:**
- Next.js 16 (React Framework)
- React 19 (UI Library)
- Tailwind CSS (Styling)
- Axios (HTTP Client)

**Backend:**
- Express.js (Web Framework)
- Mongoose (MongoDB ODM)
- Node.js (Runtime)
- MongoDB (Database)

## ✨ Next Steps

1. ✅ Run the app: `npm run dev`
2. ✅ Create some todos
3. ✅ Edit, delete, and complete tasks
4. ✅ Check MongoDB to see data persisted
5. ✅ Test all API endpoints

## 🎓 Learning Resources

- [MERN Stack Guide](https://mern.io/)
- [Express.js Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Next.js Docs](https://nextjs.org/docs)
- [Mongoose Docs](https://mongoosejs.com/)

---

**Enjoy building! 🚀**
