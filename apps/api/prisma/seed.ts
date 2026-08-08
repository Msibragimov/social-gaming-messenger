import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('password123', 10);

  const alice = await prisma.user.upsert({
    where: { username: 'alice' },
    update: {},
    create: {
      username: 'alice',
      displayName: 'Alice',
      passwordHash,
      birthYear: 2000,
    },
  });

  const bob = await prisma.user.upsert({
    where: { username: 'bob' },
    update: {},
    create: {
      username: 'bob',
      displayName: 'Bob',
      passwordHash,
      birthYear: 2001,
    },
  });

  await prisma.friendship.upsert({
    where: {
      fromUserId_toUserId: { fromUserId: alice.id, toUserId: bob.id },
    },
    update: { status: 'accepted' },
    create: {
      fromUserId: alice.id,
      toUserId: bob.id,
      status: 'accepted',
    },
  });

  console.log('Seeded alice / bob (password: password123), already friends');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
