import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import * as authService from '../services/authService.js';

export const register = async (req: AuthRequest, res: Response) => {
  try {
    const result = await authService.register(req.body);
    res.status(201).json(result);
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    }
  }
};

export const login = async (req: AuthRequest, res: Response) => {
  try {
    const result = await authService.login(req.body);
    res.status(200).json(result);
  } catch (error) {
    if (error instanceof Error) {
      res.status(401).json({ error: error.message });
    }
  }
};
