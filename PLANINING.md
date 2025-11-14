# **Plan de Desarrollo del MVP \- Neppi v1.0 (planning.md)**

Objetivo: Guiar el desarrollo del Producto Mínimo Viable (MVP) de Neppi en un plazo de 8 semanas, basado en los requisitos del PRD v4.0.  
Metodología: VIBECODING (Desarrollo Modular por Fases).  
Documento Fuente: Documento de Requisitos de Producto (PRD) \- Neppi v4.0 Final \- 27-10-2025 o PRD.MD  
Stack Tecnológico: Next.js (App Router), TypeScript, Supabase (PostgreSQL), Prisma, NextAuth.js, Shadcn/ui, Zustand, Zod, React-Hook-Form.

## **Fase 0: Fundación y Configuración (Estimación: 4-5 días)**

El objetivo de esta fase es establecer la estructura del proyecto, la base de datos y los cimientos de la UI.

| Tarea | PRD Ref | Detalles Técnicos / Notas | Estimación |
| :---- | :---- | :---- | :---- |
| **0.1. Configuración del Proyecto** | 3 | \- Inicializar proyecto Next.js 14+ (App Router, TypeScript). \- Configurar ESLint, Prettier, Husky. \- Instalar y configurar Tailwind CSS. | 0.5 días |
| **0.2. Configuración de Supabase y Prisma** | 3, 6 | \- Crear proyecto en Supabase (Base de Datos PostgreSQL). \- Configurar Supabase Storage. \- Inicializar Prisma y conectar a la BD de Supabase. | 0.5 días |
| **0.3. Creación del Esquema de BD (Prisma)** | 6 | \- Definir **todos** los 14 modelos en schema.prisma (users, merchants, customers, credit\_line\_applications, purchases, installments, payments, level, modulo, roles, sucursales, cajas, parametros, commissions). \- Prestar especial atención a las relaciones, FKs, Enums y tipos (Decimal). | 2 días |
| **0.4. Ejecución de Migración Inicial** | 6 | \- Ejecutar npx prisma migrate dev para crear el esquema en Supabase. \- Habilitar Row Level Security (RLS) en Supabase para todas las tablas. | 0.5 días |
| **0.5. Configuración de UI y Estado** | 3 | \- Instalar y configurar Shadcn/ui. \- Instalar Zustand y configurar un *store* global básico (ej. para sesión de usuario). \- Crear layout principal (/app/layout.tsx) con tema (modo oscuro/claro). | 1 día |

## **Fase 1: Autenticación y Onboarding (Estimación: 7-8 días)**

El objetivo es permitir que los usuarios se registren, inicien sesión y completen los flujos de solicitud ("Mago de Oz").

| Tarea | PRD Ref | Detalles Técnicos / Notas | Estimación |
| :---- | :---- | :---- | :---- |
| **1.1. Configuración de NextAuth.js** | 0.6, 3 | \- Configurar NextAuth.js (v5+) con el proveedor Credentials (Email/Password). \- Usar el Adapter de Prisma. \- Definir la estrategia de sesión (JWT). | 1.5 días |
| **1.2. Páginas de Autenticación** | 0.2, 0.3, 0.4, 0.5 | \- Crear las páginas: /login, /register-customer, /register-merchant, /forgot-password. \- Usar Zod y React-Hook-Form para validación. | 2 días |
| **1.3. Middleware de Roles (RBAC)** | 0.6 | \- Crear middleware.ts que proteja las rutas /app/\*. \- Debe leer el tipouser del token/sesión y redirigir a los dashboards correctos (ej. /app/admin, /app/merchant, /app/customer). | 1 día |
| **1.4. Flujo 1: Onboarding Comprador** | Flujo 1, 2.2 | \- Crear formulario multi-paso (Zod/React-Hook-Form). \- Incluir lógica de carga de archivos (múltiples) a Supabase Storage (PRD 3). \- Al enviar, crear credit\_line\_applications y llamar (simuladamente) a la API de Scoring. \- Guardar respuesta del scoring y poner en estado "En Revisión". | 3 días |
| **1.5. Flujo 2: Onboarding Vendedor** | Flujo 2, 3.2 | \- Crear formulario de registro inicial (Lead). \- Crear formulario de "Datos Ampliados" dentro del dashboard de Vendedor (para ser llenado post-aprobación). | 1 día |

## **Fase 2: Portal NEPPI\_ADMIN (Aprobación Manual) (Estimación: 5 días)**

El objetivo es construir el back-office para que el equipo de Neppi valide y apruebe manualmente las solicitudes.

| Tarea | PRD Ref | Detalles Técnicos / Notas | Estimación |
| :---- | :---- | :---- | :---- |
| **2.1. Layout Portal Admin** | 1.1 | \- Crear layout para /app/admin. \- Crear Dashboard (PRD 1.1) con componentes *placeholder* para KPIs (se conectarán en Fase 4). | 0.5 días |
| **2.2. Gestión Solicitudes Compradores** | 1.2, Flujo 1 | \- Datatable (Shadcn) de credit\_line\_applications (filtrar por "En Revisión"). \- Vista de Detalle: Mostrar datos, visor de documentos (links a Supabase Storage), y respuesta del Scoring. \- **Formulario de Aprobación (Mago de Oz):** Inputs para level, credit\_limit, credit\_inicial y botones "Aprobar" / "Rechazar". \- *Lógica Backend:* Al aprobar, debe actualizar customers (status, level\_id, limits) y credit\_line\_applications (status). | 3 días |
| **2.3. Gestión Solicitudes Vendedores** | 1.3, Flujo 2 | \- Datatable (Shadcn) de merchants (filtrar por "PENDING"). \- Vista de Detalle (simple). \- Botones "Aprobar" / "Rechazar" que cambian merchants.status. | 1 día |
| **2.4. Configuración (Parámetros)** | 1.10 | \- Crear CRUD para la tabla level (Niveles). \- Crear CRUD para parametros (para setear tasa\_bcv manualmente en v1). | 0.5 días |

## **Fase 3: El Ciclo de Negocio \- Venta y Pago (Estimación: 9-10 días)**

El objetivo es construir los flujos transaccionales clave que validan el modelo de negocio (Flujos 3 y 4).

| Tarea | PRD Ref | Detalles Técnicos / Notas | Estimación |
| :---- | :---- | :---- | :---- |
| **3.1. Portal MERCHANT: Nueva Venta** | 3.3, Flujo 3 | \- Crear el formulario "Nueva Venta" en el dashboard de Vendedor. \- Input con Autocompletar (buscar customers por RIF). \- API que retorna available\_credit y level del cliente. \- Input "Monto Factura". | 2 días |
| **3.2. Lógica Backend de Venta** | Flujo 3 | \- API Route (/api/purchases/create) que: 1\. Recibe customer\_id, merchant\_id, total\_amount\_usd. 2\. Calcula (Caso 1 vs Caso 2: Financiado, No Financiado, Inicial). 3\. Valida available\_credit. 4\. Crea purchases y sus installments (1 inicial \+ 3 cuotas) en una transacción de Prisma. 5\. Actualiza (reduce) customers.available\_credit. | 2 días |
| **3.3. Aceptación de Compra (QR/Token)** | Flujo 3 | \- Implementar la lógica de confirmación del comprador. \- **Opción MVP:** Un estado "Por Aceptar" (PRD 3.4) que el cliente aprueba en su portal. \- **Opción Avanzada (si hay tiempo):** Generar QR/código que el cliente escanea/ingresa para confirmar. (Priorizar "Por Aceptar"). | 1 día |
| **3.4. Portal CUSTOMER: Pagar Cuota** | 2.4, Flujo 4 | \- Datatable de installments (Mis Cuotas). \- Botón "Pagar Cuota". \- **Formulario de Pago Manual:** Inputs (banco, ref, fecha) y Carga de Comprobante (Supabase Storage). \- *Lógica Backend:* Crea un payments (temporal) y cambia installments.status a "En Conciliación". | 2 días |
| **3.5. Portal MERCHANT: Conciliar Pago** | 3.5, Flujo 4 | \- Datatable de installments (filtrar por "En Conciliación"). \- Botón "Revisar Pago": Modal que muestra datos y el comprobante. \- Botones "Confirmar" / "Rechazar". | 2 días |
| **3.6. Lógica Backend de Pago** | Flujo 4 | \- API Route (/api/payments/conciliate) que: 1\. Cambia installments.status a "Pagada". 2\. Crea el registro final en payments. 3\. Actualiza (incrementa) customers.available\_credit. | 1 día |

## **Fase 4: Portales de Gestión y KPIs (Estimación: 12-13 días)**

El objetivo es completar los dashboards y módulos CRUD para que los usuarios puedan autogestionarse.

| Tarea | PRD Ref | Detalles Técnicos / Notas | Estimación |
| :---- | :---- | :---- | :---- |
| **4.1. Portal NEPPI\_ADMIN (Completar)** | 1.1, 1.4-1.9 | \- Conectar KPIs del Dashboard (PRD 1.1). \- Gestión de Cartera (PRD 1.4) (Datatable de purchases con filtros y exportación). \- Gestión de Mora (PRD 1.5) (Datatable de installments vencidas). \- Gestión de Comisiones (PRD 1.6) (UI simple). \- CRUDs (Users, Merchants, Customers) (PRD 1.7-1.9). | 4 días |
| **4.2. Portal CUSTOMER (Completar)** | 2.1, 2.3, 2.5-2.9 | \- Conectar KPIs del Dashboard (PRD 2.1) (usar Recharts). \- UI de "Mis Compras" (PRD 2.3). \- UI "Ecosistema" y "Buscar Proveedores" (PRD 2.5, 2.6). \- Gestión de Usuarios Extras y Permisos (CRUDs users, roles, modulo) (PRD 2.7, 2.8). \- Configuración de Perfil y Empresa (PRD 2.9). | 4 días |
| **4.3. Portal MERCHANT (Completar)** | 3.1, 3.4, 3.6-3.11 | \- Conectar KPIs del Dashboard (PRD 3.1) (usar Recharts). \- UI "Gestión de Ventas" (PRD 3.4). \- UI "Gestión de Clientes" (PRD 3.6). \- UI "Mis Comisiones" (PRD 3.7) (Formulario de pago manual). \- Gestión de Usuarios Extras y Permisos (PRD 3.8, 3.10). \- Gestión de Sucursales y Cajas (CRUDs) (PRD 3.9). \- Configuración (PRD 3.11). | 5 días |

## **Fase 5: Tareas de Backend y Cierre (Estimación: 4-5 días)**

El objetivo es automatizar procesos de fondo y preparar la aplicación para el lanzamiento del piloto.

| Tarea | PRD Ref | Detalles Técnicos / Notas | Estimación |
| :---- | :---- | :---- | :---- |
| **5.1. CRON Job: Tasa BCV** | 3 | \- Script (ej. en /api/cron/bcv) que Scrapea bcv.org.ve y actualiza parametros.tasa\_bcv. \- Configurar en Supabase (o Vercel) para que se ejecute diariamente. | 1 día |
| **5.2. CRON Job: Gestión de Mora** | 1.5 | \- Script (/api/cron/overdue) que: 1\. Busca installments donde due\_date \< hoy y status \= "PENDING". 2\. Cambia status a "OVERDUE". 3\. (Opcional) Aplica lógica de penalidad por mora (v1.1). | 1 día |
| **5.3. CRON Job: Notificaciones** | 1.5 | \- Script (/api/cron/notifications) que: 1\. Busca cuotas por vencer (5, 3, 1 día) y vencidas (1, 3 días). 2\. Envía emails (usar Resend/Postmark) a los clientes. | 1 día |
| **5.4. CRON Job: Comisiones** | 1.6 | \- Script (/api/cron/commissions) que: 1\. Calcula comisiones de purchases completadas. 2\. Agrega el monto al saldo deudor del merchant. | 0.5 días |
| **5.5. Configuración PWA** | 3 | \- Configurar manifest.json y Service Worker para PWA. | 0.5 días |
| **5.6. Pruebas E2E y Cierre** | N/A | \- Prueba manual completa de los 4 Flujos Clave. \- Revisión final de seguridad (RLS, validaciones Zod). \- Despliegue en Vercel. | 1 día |

**Total Estimado: \~40 días hábiles (\~8 Semanas)**