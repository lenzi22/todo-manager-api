
const { z } = require('zod');

const taskCreateSchema = z.object({
  title: z.string().trim().min(1, 'Title is required'),
  description: z.string().optional(),
  completed: z.boolean().optional(),
  priority: z.enum(['low', 'medium', 'high']).optional()
});

const taskUpdateSchema = taskCreateSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    'Provide at least one field to update'
  );

const { validate } = require('./authValidators');

module.exports = {
  taskCreateSchema,
  taskUpdateSchema,
  validate
};
