/**
 * Script para exportar usuarios actuales ANTES de la migración
 * Usa consultas SQL directas para evitar conflictos con el nuevo schema
 */

import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function main() {
  console.log('📋 Exportando usuarios actuales de la base de datos...\n');

  try {
    // Consultar usuarios con SQL directo para evitar conflictos de schema
    const users: any[] = await prisma.$queryRaw`
      SELECT 
        u.id,
        u.email,
        u.name,
        u.last_name,
        u.phone_number,
        u.password,
        u.role,
        u.is_active,
        u.last_login,
        u.ip_created,
        u.created_at,
        u.updated_at
      FROM users u
      ORDER BY u.created_at ASC
    `;

    const merchants: any[] = await prisma.$queryRaw`
      SELECT 
        m.id,
        m.name,
        m.rif,
        m.status,
        m.bank_account_info
      FROM "Merchant" m
    `;

    const customers: any[] = await prisma.$queryRaw`
      SELECT 
        c.id,
        c.name,
        c.rif,
        c.credit_level,
        c.credit_limit,
        c.available_credit
      FROM "Customer" c
    `;

    const merchantUsers: any[] = await prisma.$queryRaw`
      SELECT 
        mu.user_id,
        mu.merchant_id,
        mu.role
      FROM "MerchantUser" mu
    `;

    const customerUsers: any[] = await prisma.$queryRaw`
      SELECT 
        cu.user_id,
        cu.customer_id,
        cu.role
      FROM "CustomerUser" cu
    `;

    const backup = {
      exportDate: new Date().toISOString(),
      users,
      merchants,
      customers,
      merchantUsers,
      customerUsers,
    };

    // Guardar backup en archivo JSON
    const backupPath = path.join(process.cwd(), 'scripts', 'backup-users.json');
    fs.writeFileSync(backupPath, JSON.stringify(backup, null, 2));

    console.log(`✅ Backup guardado en: ${backupPath}\n`);
    console.log(`📊 Resumen:`);
    console.log(`   - Usuarios: ${users.length}`);
    console.log(`   - Comercios: ${merchants.length}`);
    console.log(`   - Compradores: ${customers.length}`);
    console.log(`   - Relaciones Merchant-User: ${merchantUsers.length}`);
    console.log(`   - Relaciones Customer-User: ${customerUsers.length}\n`);

    // Mostrar detalle de usuarios
    console.log('👥 Detalle de usuarios:\n');
    users.forEach((user, index) => {
      console.log(`--- Usuario ${index + 1} ---`);
      console.log(`ID: ${user.id}`);
      console.log(`Email: ${user.email}`);
      console.log(`Nombre: ${user.name || 'N/A'} ${user.last_name || ''}`);
      console.log(`Role: ${user.role}`);
      console.log(`Activo: ${user.is_active}`);
      
      // Buscar relaciones
      const merchantRel = merchantUsers.find(mu => mu.user_id === user.id);
      if (merchantRel) {
        const merchant = merchants.find(m => m.id === merchantRel.merchant_id);
        console.log(`Comercio: ${merchant?.name || 'N/A'} (${merchantRel.role})`);
      }
      
      const customerRel = customerUsers.find(cu => cu.user_id === user.id);
      if (customerRel) {
        const customer = customers.find(c => c.id === customerRel.customer_id);
        console.log(`Comprador: ${customer?.name || 'N/A'} (${customerRel.role})`);
      }
      
      console.log('');
    });

  } catch (error) {
    console.error('❌ Error al exportar usuarios:', error);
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
