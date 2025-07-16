
import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  const adminEmail = 'daniel@neppi.io';
  const adminPassword = 'Dani0816*'; // ¡Usar una variable de entorno en un caso real!
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  // Crear o actualizar el usuario NEPPI_ADMIN
  const adminUser = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: hashedPassword,
      role: Role.NEPPI_ADMIN,
      name: 'Neppi Admin', // Añadimos un nombre por defecto
    },
  });

  console.log(`Upserted NEPPI_ADMIN user: ${adminUser.email}`);

  // Aquí puedes añadir la creación de otros datos de prueba, como:
  // - Un comercio de prueba (merchant)
  // - Un usuario MERCHANT_ADMIN para ese comercio
  // - Un comprador de prueba (customer)
  // - Un usuario CUSTOMER_ADMIN para ese comprador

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
