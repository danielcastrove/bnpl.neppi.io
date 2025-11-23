/**
 * Script para verificar qué tablas existen en la base de datos
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('📋 Verificando tablas en la base de datos...\n');

  try {
    const tables: any[] = await prisma.$queryRaw`
      SELECT tablename 
      FROM pg_tables 
      WHERE schemaname = 'public'
      ORDER BY tablename
    `;

    console.log(`Total de tablas encontradas: ${tables.length}\n`);
    
    tables.forEach((table, index) => {
      console.log(`${index + 1}. ${table.tablename}`);
    });
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
