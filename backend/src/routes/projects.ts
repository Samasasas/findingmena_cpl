import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate } from '../middleware/auth.js';
import { AuthRequest } from '../middleware/auth.js';

const router = Router();
const prisma = new PrismaClient();

// Get all projects with filters
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const { category, status, page = '1', limit = '10' } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const projects = await prisma.project.findMany({
      where: {
        ...(category && { category: String(category) }),
        ...(status && { status: String(status) as any }),
      },
      include: { client: { select: { id: true, name: true } } },
      skip,
      take: Number(limit),
      orderBy: { createdAt: 'desc' },
    });

    const total = await prisma.project.count({
      where: {
        ...(category && { category: String(category) }),
        ...(status && { status: String(status) as any }),
      },
    });

    res.json({
      projects,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// Get project by ID
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        client: { select: { id: true, name: true, email: true } },
        matches: { include: { agency: true } },
      },
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

// Create project (protected)
router.post('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, category, budget, budgetType, timeline, deadline } = req.body;

    const project = await prisma.project.create({
      data: {
        title,
        description,
        category,
        budget,
        budgetType: budgetType || 'FIXED',
        timeline,
        deadline: deadline ? new Date(deadline) : undefined,
        clientId: req.userId!,
      },
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create project' });
  }
});

// Update project (protected)
router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const project = await prisma.project.findUnique({ where: { id } });

    if (!project || project.clientId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const updated = await prisma.project.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(status && { status }),
      },
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update project' });
  }
});

export default router;
