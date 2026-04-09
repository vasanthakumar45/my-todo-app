const express = require('express');
const router  = express.Router();
const Todo    = require('../models/todo');

// ─── GET /todos ─────────────────────────────────────
// Get all todos, newest first
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── POST /todos ────────────────────────────────────
// Create a new todo
router.post('/', async (req, res) => {
  try {
    const todo = new Todo({
      title:       req.body.title,
      description: req.body.description
    });
    const saved = await todo.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ─── PUT /todos/:id ─────────────────────────────────
// Update a todo by ID
router.put('/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }    // Return updated document
    );
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ─── DELETE /todos/:id ──────────────────────────────
// Delete a todo by ID
router.delete('/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json({ message: 'Todo deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
