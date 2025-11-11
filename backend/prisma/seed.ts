import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  await prisma.message.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.review.deleteMany();
  await prisma.projectMatch.deleteMany();
  await prisma.project.deleteMany();
  await prisma.portfolioItem.deleteMany();
  await prisma.agencyProfile.deleteMany();
  await prisma.user.deleteMany();
  await prisma.category.deleteMany();
  await prisma.service.deleteMany();

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Web Development',
        slug: 'web-development',
        description: 'Building modern web applications',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Mobile Development',
        slug: 'mobile-development',
        description: 'iOS and Android app development',
      },
    }),
    prisma.category.create({
      data: {
        name: 'UI/UX Design',
        slug: 'ui-ux-design',
        description: 'User interface and experience design',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Branding',
        slug: 'branding',
        description: 'Brand identity and strategy',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Digital Marketing',
        slug: 'digital-marketing',
        description: 'Online marketing and SEO services',
      },
    }),
  ]);

  // Create services
  const services = await Promise.all([
    prisma.service.create({
      data: {
        name: 'Web Design',
        slug: 'web-design',
      },
    }),
    prisma.service.create({
      data: {
        name: 'Frontend Development',
        slug: 'frontend-development',
      },
    }),
    prisma.service.create({
      data: {
        name: 'Backend Development',
        slug: 'backend-development',
      },
    }),
    prisma.service.create({
      data: {
        name: 'Full Stack Development',
        slug: 'full-stack-development',
      },
    }),
  ]);

  // Create test users (clients)
  const hashedPassword = await bcrypt.hash('password123', 10);

  const client1 = await prisma.user.create({
    data: {
      email: 'client1@example.com',
      name: 'John Client',
      password: hashedPassword,
      role: 'CLIENT',
    },
  });

  const client2 = await prisma.user.create({
    data: {
      email: 'client2@example.com',
      name: 'Sarah Client',
      password: hashedPassword,
      role: 'CLIENT',
    },
  });

  // Create test users (agencies)
  const agency1User = await prisma.user.create({
    data: {
      email: 'agency1@example.com',
      name: 'Tech Agency One',
      password: hashedPassword,
      role: 'AGENCY',
    },
  });

  const agency2User = await prisma.user.create({
    data: {
      email: 'agency2@example.com',
      name: 'Creative Studio',
      password: hashedPassword,
      role: 'AGENCY',
    },
  });

  // Create agency profiles
  const agency1 = await prisma.agencyProfile.create({
    data: {
      userId: agency1User.id,
      companyName: 'Tech Agency One',
      description: 'Leading web development agency specializing in modern tech stack',
      website: 'https://techagency1.com',
      location: 'Dubai',
      country: 'UAE',
      rating: 4.8,
      reviewCount: 24,
      isVerified: true,
      categoryIds: [categories[0].id, categories[1].id],
      serviceIds: [services[0].id, services[3].id],
    },
  });

  const agency2 = await prisma.agencyProfile.create({
    data: {
      userId: agency2User.id,
      companyName: 'Creative Studio',
      description: 'Award-winning design and branding agency',
      website: 'https://creativestudio.com',
      location: 'Cairo',
      country: 'Egypt',
      rating: 4.9,
      reviewCount: 18,
      isVerified: true,
      categoryIds: [categories[2].id, categories[3].id],
      serviceIds: [services[0].id],
    },
  });

  // Create portfolio items
  await prisma.portfolioItem.create({
    data: {
      agencyId: agency1.id,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration',
      link: 'https://example-ecommerce.com',
    },
  });

  await prisma.portfolioItem.create({
    data: {
      agencyId: agency2.id,
      title: 'Brand Identity Redesign',
      description: 'Complete brand refresh including logo, colors, and guidelines',
    },
  });

  // Create sample projects
  const project1 = await prisma.project.create({
    data: {
      clientId: client1.id,
      title: 'Build a Real Estate Marketplace',
      description: 'Need a modern real estate marketplace with advanced filtering and listings',
      category: 'Web Development',
      budget: 25000,
      budgetType: 'FIXED',
      timeline: '3 months',
      status: 'OPEN',
      deadline: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    },
  });

  const project2 = await prisma.project.create({
    data: {
      clientId: client2.id,
      title: 'Mobile App for Restaurant Ordering',
      description: 'iOS and Android app for online food ordering',
      category: 'Mobile Development',
      budget: 35000,
      budgetType: 'FIXED',
      timeline: '4 months',
      status: 'OPEN',
      deadline: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000),
    },
  });

  // Create project matches
  await prisma.projectMatch.create({
    data: {
      projectId: project1.id,
      agencyId: agency1.id,
      matchScore: 0.92,
      status: 'PENDING',
    },
  });

  await prisma.projectMatch.create({
    data: {
      projectId: project2.id,
      agencyId: agency1.id,
      matchScore: 0.88,
      status: 'PENDING',
    },
  });

  // Create reviews
  await prisma.review.create({
    data: {
      clientId: client1.id,
      agencyId: agency1.id,
      rating: 5,
      comment: 'Excellent work! They delivered on time and exceeded expectations.',
    },
  });

  await prisma.review.create({
    data: {
      clientId: client2.id,
      agencyId: agency2.id,
      rating: 5,
      comment: 'Amazing design team. Very professional and creative.',
    },
  });

  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
