
import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  

  // --- Crear Comercio de Prueba ---
  const merchant = await prisma.merchant.upsert({
    where: { rif: 'J-12345678-9' },
    update: {},
    create: {
      name: 'Comercio de Prueba',
      rif: 'J-12345678-9',
      status: 'APPROVED',
    },
  });
  console.log(`Upserted Merchant: ${merchant.name}`);

  // --- Crear Usuario MERCHANT_ADMIN ---
  const merchantAdmin = await prisma.user.upsert({
    where: { email: 'merchant@example.com' },
    update: {},
    create: {
      email: 'merchant@example.com',
      password: await bcrypt.hash('password123', 10),
      role: 'MERCHANT_ADMIN',
      name: 'Admin',
      last_name: 'Comercio',
      merchantUsers: {
        create: {
          merchant_id: merchant.id,
          role: 'ADMIN',
        },
      },
    },
  });
  console.log(`Upserted MERCHANT_ADMIN user: ${merchantAdmin.email}`);

  // --- Crear Comprador de Prueba ---
  const customer = await prisma.customer.upsert({
    where: { rif: 'V-87654321-0' },
    update: {},
    create: {
      name: 'Comprador de Prueba',
      rif: 'V-87654321-0',
      credit_level: 'GOLD',
      credit_limit: 1500.00,
      available_credit: 1500.00,
    },
  });
  console.log(`Upserted Customer: ${customer.name}`);

  // --- Crear Usuario CUSTOMER_ADMIN ---
  const customerAdmin = await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {},
    create: {
      email: 'customer@example.com',
      password: await bcrypt.hash('password123', 10),
      role: 'CUSTOMER_ADMIN',
      name: 'Admin',
      last_name: 'Comprador',
      customerUsers: {
        create: {
          customer_id: customer.id,
          role: 'ADMIN',
        },
      },
    },
  });
  console.log(`Upserted CUSTOMER_ADMIN user: ${customerAdmin.email}`);

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
