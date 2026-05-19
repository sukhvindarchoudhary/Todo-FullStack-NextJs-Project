const express = require('express');
const router = express.Router();
const {
  getAllTodos,
  getTodo,
  createTodo,
  updateTodo,
  patchTodo,
  deleteTodo,
} = require('../controllers/todoController');

// GET all todos
router.get('/todos', getAllTodos);

// GET single todo
router.get('/todos/:id', getTodo);

// POST create new todo
router.post('/todos', createTodo);

// PUT update todo (full update)
router.put('/todos/:id', updateTodo);

// PATCH update todo (partial update)
router.patch('/todos/:id', patchTodo);

// DELETE todo
router.delete('/todos/:id', deleteTodo);

module.exports = router;
