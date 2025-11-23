/**
 * Script para verificar que la migración se completó exitosamente
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🔍 Verificando migración y datos...\n');

  try {
    // Contar registros por tabla
    const users = await prisma.user.count();
    const merchants = await prisma.merchant.count();
    const customers = await prisma.customer.count();
    const levels = await prisma.level.count();
    const parametros = await prisma.parametros.count();
    const commissions = await prisma.commission.count();
    const categories = await prisma.category.count();

    console.log('📊 Total de registros por tabla:');
    console.log(`   - Users: ${users}`);
    console.log(`   - Merchants: ${merchants}`);
    console.log(`   - Customers: ${customers}`);
    console.log(`   - Levels: ${levels}`);
    console.log(`   - Parametros: ${parametros}`);
    console.log(`   - Commissions: ${commissions}`);
    console.log(`   - Categories: ${categories}\n`);

    // Verificar niveles de crédito
    console.log('🎖️  Niveles de crédito:');
    const levelsData = await prisma.level.findMany({
      orderBy: { credit_limit: 'asc' },
    });
    
    levelsData.forEach((level) => {
      console.log(`   - ${level.name}: $${level.credit_limit.toNumber()} (${level.credit_inicial.toNumber() * 100}% inicial)`);
    });

    // Verificar parámetros
    console.log('\n⚙️  Parámetros del sistema:');
    const params = await prisma.parametros.findFirst();
    if (params) {
      console.log(`   - Tasa BCV: ${params.tasa_bcv}`);
      console.log(`   - Días de crédito: ${params.credit_days}`);
      console.log(`   - Número de cuotas: ${params.cant_installments}`);
    }

    // Verificar usuarios
    console.log('\n👥 Usuarios migrados:');
    const usersData = await prisma.user.findMany({
      include: {
        merchant: {
          select: { name: true },
        },
        customer: {
          select: { name: true },
        },
      },
    });

    usersData.forEach((user) => {
      console.log(`   - ${user.email} (${user.tipouser})`);
      if (user.merchant) {
        console.log(`     🏪 Merchant: ${user.merchant.name}`);
      }
      if (user.customer) {
        console.log(`     👤 Customer: ${user.customer.name}`);
      }
    });

    console.log('\n✅ Verificación completada exitosamente!');

  } catch (error) {
    console.error('❌ Error en la verificación:', error);
    throw error;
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
