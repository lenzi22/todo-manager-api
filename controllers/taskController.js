
const prisma = require('../config/db');

// CREATE TASK
const createTask = async (req, res) => {
  try {
    const { title, description, completed, priority } = req.body;

    const task = await prisma.task.create({
      data: {
        title,
        description: description ?? '',
        completed: completed ?? false,
        priority: priority ?? 'medium',
        userId: req.user.id
      }
    });

    return res.status(201).json({
      message: 'Task created successfully',
      task
    });
  } catch (error) {
    console.error('Create task error:', error);
    return res.status(500).json({ message: 'Unable to create task' });
  }
};

// GET ALL TASKS BELONGING TO LOGGED-IN USER
const getTasks = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' }
    });

    return res.status(200).json({
      count: tasks.length,
      tasks
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    return res.status(500).json({ message: 'Unable to retrieve tasks' });
  }
};

// GET ONE TASK
const getTaskById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid task ID' });
    }

    const task = await prisma.task.findFirst({
      where: {
        id,
        userId: req.user.id
      }
    });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    return res.status(200).json({ task });
  } catch (error) {
    console.error('Get task error:', error);
    return res.status(500).json({ message: 'Unable to retrieve task' });
  }
};

// UPDATE TASK
const updateTask = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid task ID' });
    }

    const existingTask = await prisma.task.findFirst({
      where: {
        id,
        userId: req.user.id
      }
    });

    if (!existingTask) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const task = await prisma.task.update({
      where: { id },
      data: req.body
    });

    return res.status(200).json({
      message: 'Task updated successfully',
      task
    });
  } catch (error) {
    console.error('Update task error:', error);
    return res.status(500).json({ message: 'Unable to update task' });
  }
};

// DELETE TASK
const deleteTask = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid task ID' });
    }

    const result = await prisma.task.deleteMany({
      where: {
        id,
        userId: req.user.id
      }
    });

    if (result.count === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    return res.status(200).json({
      message: 'Task deleted successfully'
    });
  } catch (error) {
    console.error('Delete task error:', error);
    return res.status(500).json({ message: 'Unable to delete task' });
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
};
