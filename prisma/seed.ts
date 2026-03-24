import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  // Create Admin User
  await prisma.user.upsert({
    where: { email: 'admin@chronicles.com' },
    update: {},
    create: {
      email: 'admin@chronicles.com',
      password: hashedPassword,
      name: 'The Chronicler',
      role: 'ADMIN',
    },
  });

  // Create Tags
  const fantasy = await prisma.tag.upsert({ where: { name: 'Fantasy' }, update: {}, create: { name: 'Fantasy' } });
  const scifi = await prisma.tag.upsert({ where: { name: 'Sci-Fi' }, update: {}, create: { name: 'Sci-Fi' } });
  const mystery = await prisma.tag.upsert({ where: { name: 'Mystery' }, update: {}, create: { name: 'Mystery' } });

  // Create Stories
  await prisma.story.create({
    data: {
      title: 'The Whispering Woods',
      chapterNum: 1,
      teaserQuote: 'In the heart of the ancient forest, the trees have memories older than time itself.',
      content: 'The journey began at the edge of the Whispering Woods. Elara could feel the eyes of the forest upon her...',
      coverImage: 'https://picsum.photos/seed/forest/800/600',
      category: 'Adventure',
      tags: { connect: [{ id: fantasy.id }] },
    },
  });

  await prisma.story.create({
    data: {
      title: 'Neon Shadows',
      chapterNum: 1,
      teaserQuote: 'In the city of a thousand lights, the darkest secrets hide in plain sight.',
      content: 'The rain sizzled on the hot pavement of Sector 7. Jax adjusted his visor, the neon glow reflecting in his cybernetic eye...',
      coverImage: 'https://picsum.photos/seed/cyberpunk/800/600',
      category: 'Cyberpunk',
      tags: { connect: [{ id: scifi.id }] },
    },
  });

  // Create Characters
  await prisma.character.createMany({
    data: [
      { name: 'Elara Moonwhisper', bio: 'A young druid with the rare ability to hear the thoughts of the forest.', image: 'https://picsum.photos/seed/druid/400/400', order: 1 },
      { name: 'Jax Sterling', bio: 'A former corporate enforcer turned mercenary, searching for his lost memories.', image: 'https://picsum.photos/seed/merc/400/400', order: 2 },
      { name: 'Professor Thistle', bio: 'An eccentric historian who believes the ancient myths are more than just stories.', image: 'https://picsum.photos/seed/professor/400/400', order: 3 },
    ],
  });

  // Create Timeline Events
  await prisma.timelineEvent.createMany({
    data: [
      { title: 'The Great Awakening', description: 'The moment the magic returned to the world after centuries of silence.', date: 'Year 0', order: 1 },
      { title: 'The Rise of the Neon Cities', description: 'Technological advancement leads to the creation of sprawling megacities.', date: 'Year 150', order: 2 },
      { title: 'The Convergence', description: 'The boundaries between magic and technology begin to blur.', date: 'Year 215', order: 3 },
    ],
  });

  console.log('Seed data created successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
