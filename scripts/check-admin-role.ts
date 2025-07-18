import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  try {
    const adminUser = await prisma.user.findUnique({
      where: { email: 'daniel@neppi.io' },
      select: { email: true, role: true },
    });

    if (adminUser) {
      console.log(`User: ${adminUser.email}, Role: ${adminUser.role}`);
    } else {
      console.log('Admin user not found.');
    }
  } catch (error) {
    console.error('Error checking admin role:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
