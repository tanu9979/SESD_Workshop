import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';

const studentSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  age: Joi.number().integer().min(16).max(100).required(),
  course: Joi.string().min(2).max(50).required()
});

const updateStudentSchema = Joi.object({
  name: Joi.string().min(2).max(50).optional(),
  email: Joi.string().email().optional(),
  age: Joi.number().integer().min(16).max(100).optional(),
  course: Joi.string().min(2).max(50).optional()
});

export const validateStudent = (req: Request, res: Response, next: NextFunction) => {
  const { error } = studentSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ 
      success: false, 
      error: error.details[0].message 
    });
  }
  next();
};

export const validateUpdateStudent = (req: Request, res: Response, next: NextFunction) => {
  const { error } = updateStudentSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ 
      success: false, 
      error: error.details[0].message 
    });
  }
  next();
};