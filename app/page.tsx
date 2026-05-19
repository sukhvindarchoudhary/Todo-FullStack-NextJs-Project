'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface Todo {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
}

interface TodoFormData {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<TodoFormData>({
    title: '',
    description: '',
    priority: 'medium',
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [error, setError] = useState<string | null>(null);

  // Fetch todos from backend
  const fetchTodos = async (retryCount = 0) => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/todos`, {
        timeout: 10000,
      });
      setTodos(response.data.data);
      setError(null);
    } catch (err: any) {
      console.error('Error fetching todos:', err);
      
      let errorMsg = 'Failed to load todos';
      
      if (err.response?.status === 503) {
        errorMsg = '⚠️ Database is connecting... Please wait a moment and refresh.';
      } else if (err.code === 'ECONNREFUSED') {
        errorMsg = '❌ Backend server is not running. Start it with: npm run dev:backend';
      } else if (err.code === 'ENOTFOUND') {
        errorMsg = '❌ Cannot reach backend server. Check your internet connection.';
      } else if (err.response?.status === 500) {
        errorMsg = '❌ Server error. MongoDB connection issue. Check server logs.';
      } else if (err.message.includes('timeout')) {
        errorMsg = '⏱️ Request timeout. Backend might be slow. Try refreshing...';
      } else {
        errorMsg = `Error: ${err.message}`;
      }
      
      setError(errorMsg);
      
      // Auto-retry once after 3 seconds for connection errors
      if (retryCount === 0 && (err.code === 'ECONNREFUSED' || err.response?.status === 503)) {
        console.log('Retrying connection in 3 seconds...');
        setTimeout(() => fetchTodos(1), 3000);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
    // Retry every 5 seconds if there's an error
    const interval = error ? setInterval(() => fetchTodos(), 5000) : null;
    return () => {
      if (interval) clearInterval(interval);
    };
  }, []);

  // Handle form input changes
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Add or update todo
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }

    try {
      if (editingId) {
        // Update existing todo
        const response = await axios.put(`${API_URL}/todos/${editingId}`, formData);
        setTodos((prev) =>
          prev.map((todo) => (todo._id === editingId ? response.data.data : todo))
        );
        setEditingId(null);
      } else {
        // Create new todo
        const response = await axios.post(`${API_URL}/todos`, formData);
        setTodos((prev) => [response.data.data, ...prev]);
      }

      setFormData({ title: '', description: '', priority: 'medium' });
      setError(null);
    } catch (err: any) {
      console.error('Error saving todo:', err);
      setError(err.response?.data?.message || 'Failed to save todo');
    }
  };

  // Delete todo
  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/todos/${id}`);
      setTodos((prev) => prev.filter((todo) => todo._id !== id));
      setError(null);
    } catch (err) {
      console.error('Error deleting todo:', err);
      setError('Failed to delete todo');
    }
  };

  // Toggle todo completion
  const handleToggleComplete = async (todo: Todo) => {
    try {
      const response = await axios.patch(`${API_URL}/todos/${todo._id}`, {
        completed: !todo.completed,
      });
      setTodos((prev) =>
        prev.map((t) => (t._id === todo._id ? response.data.data : t))
      );
      setError(null);
    } catch (err) {
      console.error('Error updating todo:', err);
      setError('Failed to update todo');
    }
  };

  // Edit todo
  const handleEdit = (todo: Todo) => {
    setFormData({
      title: todo.title,
      description: todo.description || '',
      priority: todo.priority,
    });
    setEditingId(todo._id);
  };

  // Cancel edit
  const handleCancelEdit = () => {
    setFormData({ title: '', description: '', priority: 'medium' });
    setEditingId(null);
  };

  // Filter todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const completedCount = todos.filter((t) => t.completed).length;
  const activeCount = todos.length - completedCount;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading todos...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-3 mb-4">
            <h1 className="text-4xl font-bold text-gray-800">✓ Todo App</h1>
            {error ? (
              <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">
                🔴 Offline
              </span>
            ) : todos.length > 0 ? (
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                🟢 Connected
              </span>
            ) : (
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                🔵 Ready
              </span>
            )}
          </div>
          <p className="text-gray-600">Manage your tasks efficiently with our MERN Todo App</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-2 border-red-300 text-red-700 px-6 py-4 rounded-lg mb-6">
            <p className="font-medium mb-3">{error}</p>
            <div className="flex gap-2">
              <button
                onClick={() => fetchTodos()}
                className="px-4 py-2 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition"
              >
                🔄 Retry Connection
              </button>
              <button
                onClick={() => setError(null)}
                className="px-4 py-2 bg-gray-400 text-white text-sm rounded hover:bg-gray-500 transition"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <div className="text-2xl font-bold text-indigo-600">{todos.length}</div>
            <p className="text-gray-600 text-sm">Total Tasks</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{completedCount}</div>
            <p className="text-gray-600 text-sm">Completed</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{activeCount}</div>
            <p className="text-gray-600 text-sm">Active</p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            {editingId ? '✏️ Edit Todo' : '➕ Add New Todo'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Enter todo title"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter todo description (optional)"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-indigo-600 text-white font-medium py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                {editingId ? 'Update Todo' : 'Add Todo'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="flex-1 bg-gray-300 text-gray-800 font-medium py-2 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'active'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'completed'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Completed
          </button>
        </div>

        {/* Todo List */}
        <div className="space-y-3">
          {filteredTodos.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-gray-600 text-lg">
                {filter === 'all' && 'No todos yet. Create your first task!'}
                {filter === 'active' && 'No active todos. Great job! 🎉'}
                {filter === 'completed' && 'No completed todos. Keep working!'}
              </p>
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <div
                key={todo._id}
                className={`bg-white rounded-lg shadow-md p-4 flex items-start gap-4 transition hover:shadow-lg ${
                  todo.completed ? 'opacity-75' : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleComplete(todo)}
                  className="mt-1 w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />

                <div className="flex-1">
                  <h3
                    className={`font-semibold text-gray-800 ${
                      todo.completed ? 'line-through text-gray-500' : ''
                    }`}
                  >
                    {todo.title}
                  </h3>
                  {todo.description && (
                    <p
                      className={`text-sm mt-1 ${
                        todo.completed ? 'text-gray-400' : 'text-gray-600'
                      }`}
                    >
                      {todo.description}
                    </p>
                  )}
                  <div className="flex gap-2 mt-2">
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${
                        todo.priority === 'high'
                          ? 'bg-red-100 text-red-700'
                          : todo.priority === 'medium'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {todo.priority.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(todo.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(todo)}
                    className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(todo._id)}
                    className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
