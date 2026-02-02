import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { User } from '../models/User';

export class AuthController {
  register = async (req: Request, res: Response) => {
    try {
      const user = await User.create(req.body);
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!);
      res.status(201).json({ success: true, token, user: { email: user.email, role: user.role } });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  };

  login = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      
      if (!user || !await bcrypt.compare(password, user.password)) {
        return res.status(401).json({ success: false, error: 'Invalid credentials' });
      }

      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!);
      res.json({ success: true, token, user: { email: user.email, role: user.role } });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  };
}