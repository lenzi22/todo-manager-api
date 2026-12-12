
require('dotenv').config();

const express = require('express');
const prisma = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// HOME
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Todo Manager API is running with PostgreSQL and Prisma'
  });
});

// ROUTES
app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);

// UNKNOWN ROUTES
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found'
  });
});

// START SERVER
const startServer = async () => {
  try {
    await prisma.$connect();

    console.log('PostgreSQL connected successfully');

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
