/**
 * Script para migrar datos completos del schema antiguo al nuevo
 * Migra: Merchants, Customers y Users
 * Se ejecuta DESPUÉS de aplicar la migración del schema
 */

import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function main() {
  console.log('🔄 Iniciando migración de datos del backup...\n');

  // Leer el backup
  const backupPath = path.join(process.cwd(), 'scripts', 'backup-users.json');
  
  if (!fs.existsSync(backupPath)) {
    throw new Error('❌ No se encontró el archivo backup-users.json. Ejecuta primero export-current-users.ts');
  }

  const backup = JSON.parse(fs.readFileSync(backupPath, 'utf-8'));

  console.log(`📋 Leyendo backup de: ${backupPath}`);
  console.log(`📊 Resumen del backup:`);
  console.log(`   - Merchants: ${backup.merchants.length}`);
  console.log(`   - Customers: ${backup.customers.length}`);
  console.log(`   - Users: ${backup.users.length}\n`);

  let merchantsCount = 0;
  let customersCount = 0;
  let usersCount = 0;
  let errorCount = 0;

  // =====================================================
  // 1. MIGRAR MERCHANTS
  // =====================================================
  console.log('🏪 Migrando Merchants...\n');
  
  for (const merchant of backup.merchants) {
    try {
      await prisma.merchant.create({
        data: {
          id: merchant.id,
          user_id: backup.merchantUsers.find((mu: any) => mu.merchant_id === merchant.id)?.user_id || '',
          name: merchant.name,
          tipo_doc_identidad: 'J',
          rif: merchant.rif,
          status: merchant.status as any,
          bank_account_info: merchant.bank_account_info,
        },
      });
      console.log(`   ✅ Merchant migrado: ${merchant.name}`);
      merchantsCount++;
    } catch (error) {
      console.error(`   ❌ Error migrando merchant ${merchant.name}:`, error);
      errorCount++;
    }
  }

  // =====================================================
  // 2. MIGRAR CUSTOMERS
  // =====================================================
  console.log('\n👥 Migrando Customers...\n');
  
  for (const customer of backup.customers) {
    try {
      await prisma.customer.create({
        data: {
          id: customer.id,
          user_id: backup.customerUsers.find((cu: any) => cu.customer_id === customer.id)?.user_id || '',
          name: customer.name,
          tipo_doc_identidad: 'J',
          rif: customer.rif,
          status: 'APPROVED',
          credit_limit: customer.credit_limit,
          available_credit: customer.available_credit,
        },
      });
      console.log(`   ✅ Customer migrado: ${customer.name}`);
      customersCount++;
    } catch (error) {
      console.error(`   ❌ Error migrando customer ${customer.name}:`, error);
      errorCount++;
    }
  }

  // =====================================================
  // 3. MIGRAR USERS
  // =====================================================
  console.log('\n🔑 Migrando Users...\n');

  for (const oldUser of backup.users) {
    try {
      console.log(`📝 Migrando usuario: ${oldUser.email}`);

      // Encontrar relaciones en el backup
      const merchantRel = backup.merchantUsers.find((mu: any) => mu.user_id === oldUser.id);
      const customerRel = backup.customerUsers.find((cu: any) => cu.user_id === oldUser.id);

      // Mapear el rol antiguo al nuevo tipouser
      let tipouser: string;
      switch (oldUser.role) {
        case 'NEPPI_ADMIN':
          tipouser = 'NEPPI_ADMIN';
          break;
        case 'MERCHANT_ADMIN':
          tipouser = 'MERCHANT_ADMIN';
          break;
        case 'CUSTOMER_ADMIN':
          tipouser = 'CUSTOMER_ADMIN';
          break;
        default:
          tipouser = 'NEPPI_ADMIN'; // Valor por defecto
      }

      // Crear usuario en el nuevo schema
      await prisma.user.upsert({
        where: { id: oldUser.id },
        update: {
          name: oldUser.name,
          last_name: oldUser.last_name,
          email: oldUser.email,
          phone_number: oldUser.phone_number,
          password: oldUser.password,
          tipouser: tipouser as any,
          status: oldUser.is_active ? 'ACTIVE' : 'INACTIVE',
          is_active: oldUser.is_active,
          last_login: oldUser.last_login,
          merchant_id: merchantRel ? merchantRel.merchant_id : null,
          customer_id: customerRel ? customerRel.customer_id : null,
          created_at: new Date(oldUser.created_at),
          updated_at: new Date(oldUser.updated_at),
        },
        create: {
          id: oldUser.id,
          name: oldUser.name,
          last_name: oldUser.last_name,
          email: oldUser.email,
          phone_number: oldUser.phone_number,
          password: oldUser.password,
          tipouser: tipouser as any,
          status: oldUser.is_active ? 'ACTIVE' : 'INACTIVE',
          is_active: oldUser.is_active,
          last_login: oldUser.last_login,
          merchant_id: merchantRel ? merchantRel.merchant_id : null,
          customer_id: customerRel ? customerRel.customer_id : null,
          created_at: new Date(oldUser.created_at),
          updated_at: new Date(oldUser.updated_at),
        },
      });

      console.log(`   ✅ Usuario migrado exitosamente`);
      if (merchantRel) {
        console.log(`   🏪 Vinculado a merchant_id: ${merchantRel.merchant_id}`);
      }
      if (customerRel) {
        console.log(`   👤 Vinculado a customer_id: ${customerRel.customer_id}`);
      }
      console.log('');

      usersCount++;
    } catch (error) {
      console.error(`   ❌ Error migrando usuario ${oldUser.email}:`, error);
      errorCount++;
    }
  }

  console.log('\n🎉 Migración completada!');
  console.log(`📊 Resumen final:`);
  console.log(`   ✅ Merchants migrados: ${merchantsCount}`);
  console.log(`   ✅ Customers migrados: ${customersCount}`);
  console.log(`   ✅ Users migrados: ${usersCount}`);
  console.log(`   ❌ Errores: ${errorCount}\n`);

  // Verificar migración
  const totalMerchants = await prisma.merchant.count();
  const totalCustomers = await prisma.customer.count();
  const totalUsers = await prisma.user.count();
  
  console.log(`📊 Verificación en base de datos:`);
  console.log(`   - Merchants: ${totalMerchants}`);
  console.log(`   - Customers: ${totalCustomers}`);
  console.log(`   - Users: ${totalUsers}`);
}

main()
  .catch((e) => {
    console.error('❌ Error en la migración:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
