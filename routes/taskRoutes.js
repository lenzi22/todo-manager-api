
const express = require('express');

const protect = require('../middleware/authMiddleware');

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

const {
  taskCreateSchema,
  taskUpdateSchema,
  validate
} = require('../validators/taskValidators');

const router = express.Router();

// Every task route requires authentication
router.use(protect);

router.post('/', validate(taskCreateSchema), createTask);
router.get('/', getTasks);
router.get('/:id', getTaskById);
router.put('/:id', validate(taskUpdateSchema), updateTask);
router.patch('/:id', validate(taskUpdateSchema), updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
