
const express = require('express');

const app = express();

app.use(express.json());

const PORT = 3000;

// Temporary tasks database
let tasks = [
    {
        id: 1,
        title: "Learn Node.js",
        completed: false
    },
    {
        id: 2,
        title: "Learn Express.js",
        completed: false
    }
];

// Helper: Validate task ID
function isValidId(id) {
    return Number.isInteger(Number(id)) && Number(id) > 0;
}

// GET: Retrieve all tasks
app.get('/tasks', (req, res) => {
    res.status(200).json(tasks);
});

// GET: Retrieve one task by ID
app.get('/tasks/:id', (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({
            message: "Invalid task ID"
        });
    }

    const taskId = Number(req.params.id);

    const task = tasks.find(task => task.id === taskId);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.status(200).json(task);
});

// POST: Create a new task
app.post('/tasks', (req, res) => {
    const { title } = req.body || {};

    if (typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({
            message: "A valid task title is required"
        });
    }

    const newTask = {
        id: tasks.length > 0
            ? Math.max(...tasks.map(task => task.id)) + 1
            : 1,
        title: title.trim(),
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});

// PUT: Replace an existing task
app.put('/tasks/:id', (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({
            message: "Invalid task ID"
        });
    }

    const taskId = Number(req.params.id);

    const taskIndex = tasks.findIndex(
        task => task.id === taskId
    );

    if (taskIndex === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const { title, completed } = req.body || {};

    if (
        typeof title !== 'string' ||
        !title.trim() ||
        typeof completed !== 'boolean'
    ) {
        return res.status(400).json({
            message: "A valid title and completed status are required"
        });
    }

    const updatedTask = {
        id: taskId,
        title: title.trim(),
        completed: completed
    };

    tasks[taskIndex] = updatedTask;

    res.status(200).json(updatedTask);
});

// PATCH: Partially update an existing task
app.patch('/tasks/:id', (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({
            message: "Invalid task ID"
        });
    }

    const taskId = Number(req.params.id);

    const task = tasks.find(task => task.id === taskId);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const updates = req.body;

    if (
        !updates ||
        typeof updates !== 'object' ||
        Array.isArray(updates) ||
        Object.keys(updates).length === 0
    ) {
        return res.status(400).json({
            message: "Provide at least one valid field to update"
        });
    }

    const allowedFields = ['title', 'completed'];

    const invalidFields = Object.keys(updates).some(
        field => !allowedFields.includes(field)
    );

    if (invalidFields) {
        return res.status(400).json({
            message: "Only title and completed fields can be updated"
        });
    }

    if (
        updates.title !== undefined &&
        (typeof updates.title !== 'string' || !updates.title.trim())
    ) {
        return res.status(400).json({
            message: "Title must be a non-empty string"
        });
    }

    if (
        updates.completed !== undefined &&
        typeof updates.completed !== 'boolean'
    ) {
        return res.status(400).json({
            message: "Completed must be true or false"
        });
    }

    if (updates.title !== undefined) {
        task.title = updates.title.trim();
    }

    if (updates.completed !== undefined) {
        task.completed = updates.completed;
    }

    res.status(200).json(task);
});

// DELETE: Remove a task
app.delete('/tasks/:id', (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({
            message: "Invalid task ID"
        });
    }

    const taskId = Number(req.params.id);

    const taskIndex = tasks.findIndex(
        task => task.id === taskId
    );

    if (taskIndex === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks.splice(taskIndex, 1);

    res.status(200).json({
        message: "Task deleted successfully"
    });
});

// Handle requests to unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
