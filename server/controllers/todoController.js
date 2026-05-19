const Todo = require('../models/Todo');
const mongoose = require('mongoose');

// In-memory storage fallback
let inMemoryTodos = [];
let todoIdCounter = 1;

// Check DB connection status
const checkDBConnection = () => {
  return mongoose.connection.readyState === 1;
};

// Helper to create todo object for in-memory storage
const createTodoObject = (data) => {
  return {
    _id: data._id || `temp-${todoIdCounter++}`,
    title: data.title,
    description: data.description || '',
    completed: data.completed || false,
    priority: data.priority || 'medium',
    createdAt: data.createdAt || new Date(),
    updatedAt: data.updatedAt || new Date(),
  };
};

// Get all todos
exports.getAllTodos = async (req, res) => {
  try {
    if (!checkDBConnection()) {
      // Fallback to in-memory storage
      console.log('📦 Using in-memory fallback storage');
      return res.status(200).json({
        success: true,
        count: inMemoryTodos.length,
        data: inMemoryTodos,
        warning: '⚠️ Using fallback storage - MongoDB not connected',
      });
    }

    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: todos.length,
      data: todos,
    });
  } catch (error) {
    console.error('Error fetching todos:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch todos. ' + error.message,
    });
  }
};

// Get single todo
exports.getTodo = async (req, res) => {
  try {
    if (!checkDBConnection()) {
      // Fallback to in-memory storage
      const todo = inMemoryTodos.find(t => t._id === req.params.id);
      if (!todo) {
        return res.status(404).json({
          success: false,
          message: 'Todo not found',
        });
      }
      return res.status(200).json({
        success: true,
        data: todo,
        warning: '⚠️ Using fallback storage',
      });
    }

    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found',
      });
    }
    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    console.error('Error fetching todo:', error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create new todo
exports.createTodo = async (req, res) => {
  try {
    const { title, description, priority } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Title is required',
      });
    }

    if (!checkDBConnection()) {
      // Fallback to in-memory storage
      const todo = createTodoObject({ title, description, priority });
      inMemoryTodos.unshift(todo);
      console.log('📦 Todo created in fallback storage');
      return res.status(201).json({
        success: true,
        message: 'Todo created successfully (fallback)',
        data: todo,
        warning: '⚠️ Using fallback storage',
      });
    }

    const todo = await Todo.create({
      title,
      description,
      priority,
    });

    res.status(201).json({
      success: true,
      message: 'Todo created successfully',
      data: todo,
    });
  } catch (error) {
    console.error('Error creating todo:', error.message);
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update todo
exports.updateTodo = async (req, res) => {
  try {
    const { title, description, completed, priority } = req.body;

    if (!checkDBConnection()) {
      // Fallback to in-memory storage
      const todoIndex = inMemoryTodos.findIndex(t => t._id === req.params.id);
      if (todoIndex === -1) {
        return res.status(404).json({
          success: false,
          message: 'Todo not found',
        });
      }
      const updatedTodo = {
        ...inMemoryTodos[todoIndex],
        title: title !== undefined ? title : inMemoryTodos[todoIndex].title,
        description: description !== undefined ? description : inMemoryTodos[todoIndex].description,
        completed: completed !== undefined ? completed : inMemoryTodos[todoIndex].completed,
        priority: priority !== undefined ? priority : inMemoryTodos[todoIndex].priority,
        updatedAt: new Date(),
      };
      inMemoryTodos[todoIndex] = updatedTodo;
      console.log('📦 Todo updated in fallback storage');
      return res.status(200).json({
        success: true,
        message: 'Todo updated successfully (fallback)',
        data: updatedTodo,
        warning: '⚠️ Using fallback storage',
      });
    }

    let todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found',
      });
    }

    todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { title, description, completed, priority },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Todo updated successfully',
      data: todo,
    });
  } catch (error) {
    console.error('Error updating todo:', error.message);
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Patch todo (partial update)
exports.patchTodo = async (req, res) => {
  try {
    if (!checkDBConnection()) {
      // Fallback to in-memory storage
      const todoIndex = inMemoryTodos.findIndex(t => t._id === req.params.id);
      if (todoIndex === -1) {
        return res.status(404).json({
          success: false,
          message: 'Todo not found',
        });
      }
      const allowedFields = ['title', 'description', 'completed', 'priority'];
      allowedFields.forEach((field) => {
        if (req.body[field] !== undefined) {
          inMemoryTodos[todoIndex][field] = req.body[field];
        }
      });
      inMemoryTodos[todoIndex].updatedAt = new Date();
      console.log('📦 Todo patched in fallback storage');
      return res.status(200).json({
        success: true,
        message: 'Todo patched successfully (fallback)',
        data: inMemoryTodos[todoIndex],
        warning: '⚠️ Using fallback storage',
      });
    }

    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found',
      });
    }

    // Only update fields that are provided in request body
    const allowedFields = ['title', 'description', 'completed', 'priority'];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        todo[field] = req.body[field];
      }
    });

    const updatedTodo = await todo.save();

    res.status(200).json({
      success: true,
      message: 'Todo patched successfully',
      data: updatedTodo,
    });
  } catch (error) {
    console.error('Error patching todo:', error.message);
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete todo
exports.deleteTodo = async (req, res) => {
  try {
    if (!checkDBConnection()) {
      // Fallback to in-memory storage
      const todoIndex = inMemoryTodos.findIndex(t => t._id === req.params.id);
      if (todoIndex === -1) {
        return res.status(404).json({
          success: false,
          message: 'Todo not found',
        });
      }
      inMemoryTodos.splice(todoIndex, 1);
      console.log('📦 Todo deleted from fallback storage');
      return res.status(200).json({
        success: true,
        message: 'Todo deleted successfully (fallback)',
        data: {},
        warning: '⚠️ Using fallback storage',
      });
    }

    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Todo deleted successfully',
      data: {},
    });
  } catch (error) {
    console.error('Error deleting todo:', error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};