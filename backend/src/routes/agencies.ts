import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate } from '../middleware/auth.js';
import { AuthRequest } from '../middleware/auth.js';

const router = Router();
const prisma = new PrismaClient();

// Get all agencies with filters
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const { category, country, search, page = '1', limit = '10' } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const agencies = await prisma.agencyProfile.findMany({
      where: {
        ...(category && { categoryIds: { has: String(category) } }),
        ...(country && { country: { contains: String(country), mode: 'insensitive' } }),
        ...(search && {
          OR: [
            { companyName: { contains: String(search), mode: 'insensitive' } },
            { description: { contains: String(search), mode: 'insensitive' } },
          ],
        }),
      },
      include: { user: { select: { id: true, name: true, image: true } } },
      skip,
      take: Number(limit),
      orderBy: { rating: 'desc' },
    });

    const total = await prisma.agencyProfile.count({
      where: {
        ...(category && { categoryIds: { has: String(category) } }),
        ...(country && { country: { contains: String(country), mode: 'insensitive' } }),
        ...(search && {
          OR: [
            { companyName: { contains: String(search), mode: 'insensitive' } },
            { description: { contains: String(search), mode: 'insensitive' } },
          ],
        }),
      },
    });

    res.json({
      agencies,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch agencies' });
  }
});

// Get agency by ID
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const agency = await prisma.agencyProfile.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true, image: true } },
        portfolioItems: true,
        reviews: { include: { client: { select: { id: true, name: true } } } },
      },
    });

    if (!agency) {
      return res.status(404).json({ error: 'Agency not found' });
    }

    res.json(agency);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch agency' });
  }
});

// Update agency profile (protected)
router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { companyName, description, website, location, country } = req.body;

    const agency = await prisma.agencyProfile.findUnique({
      where: { id },
      include: { user: true },
    });

    if (!agency || agency.userId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const updated = await prisma.agencyProfile.update({
      where: { id },
      data: {
        ...(companyName && { companyName }),
        ...(description && { description }),
        ...(website && { website }),
        ...(location && { location }),
        ...(country && { country }),
      },
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update agency' });
  }
});

export default router;
