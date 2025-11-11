import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate } from '../middleware/auth.js';
import { AuthRequest } from '../middleware/auth.js';

const router = Router();
const prisma = new PrismaClient();

// Get reviews for an agency
router.get('/agency/:agencyId', async (req: AuthRequest, res: Response) => {
  try {
    const { agencyId } = req.params;

    const reviews = await prisma.review.findMany({
      where: { agencyId },
      include: { client: { select: { id: true, name: true, image: true } } },
      orderBy: { createdAt: 'desc' },
    });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// Create review (protected)
router.post('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { agencyId, rating, comment } = req.body;

    const existingReview = await prisma.review.findUnique({
      where: { clientId_agencyId: { clientId: req.userId!, agencyId } },
    });

    if (existingReview) {
      return res.status(400).json({ error: 'You already reviewed this agency' });
    }

    const review = await prisma.review.create({
      data: {
        clientId: req.userId!,
        agencyId,
        rating: Math.min(5, Math.max(1, rating)),
        comment,
      },
    });

    // Update agency rating
    const reviews = await prisma.review.findMany({ where: { agencyId } });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await prisma.agencyProfile.update({
      where: { id: agencyId },
      data: {
        rating: avgRating,
        reviewCount: reviews.length,
      },
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create review' });
  }
});

export default router;
