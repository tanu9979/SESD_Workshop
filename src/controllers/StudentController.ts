import { Request, Response } from 'express';
import { StudentService } from '../services/StudentService';

export class StudentController {
  private service = new StudentService();

  create = async (req: Request, res: Response) => {
    try {
      const student = await this.service.create(req.body);
      res.status(201).json({ success: true, data: student });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  };

  getAll = async (req: Request, res: Response) => {
    try {
      const result = await this.service.getAll(req.query);
      res.json({ success: true, ...result });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  };

  getById = async (req: Request, res: Response) => {
    try {
      const student = await this.service.getById(req.params.id);
      if (!student) return res.status(404).json({ success: false, error: 'Student not found' });
      res.json({ success: true, data: student });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      const student = await this.service.update(req.params.id, req.body);
      if (!student) return res.status(404).json({ success: false, error: 'Student not found' });
      res.json({ success: true, data: student });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  };

  delete = async (req: Request, res: Response) => {
    try {
      const student = await this.service.delete(req.params.id);
      if (!student) return res.status(404).json({ success: false, error: 'Student not found' });
      res.json({ success: true, message: 'Student deleted' });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  };
}