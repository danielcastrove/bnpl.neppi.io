# 📊 Resumen del Proyecto Neppi - Estado Actual (Versión Anterior)

**Fecha de Análisis:** 13 de Noviembre, 2025  
**Versión del Proyecto:** 0.1.0  
**Estado:** Desarrollo Inicial - MVP Fase 1

---

## 🎯 Visión General del Proyecto

Neppi es una plataforma FinTech SaaS de tipo "Buy Now, Pay Later" (BNPL) diseñada específicamente para transacciones B2B. La aplicación permite a empresas compradoras obtener líneas de crédito rotativas de forma automatizada, mientras que los comercios afiliados pueden vender a crédito sin asumir riesgos.

### Concepto Clave
El sistema utiliza un motor de scoring externo para evaluar y asignar automáticamente líneas de crédito a empresas compradoras basándose en sus documentos fiscales y legales. Los compradores se clasifican en niveles (Bronce, Plata, Oro, Platino) que determinan sus condiciones de pago.

---

## 🏗️ Arquitectura del Proyecto Actual

### Stack Tecnológico Implementado

#### Frontend
- **Framework:** Next.js 15.3.5 (App Router)
- **Lenguaje:** TypeScript 5.x
- **UI Library:** Shadcn/ui con componentes Radix UI
- **Estilos:** Tailwind CSS 3.4.1
- **Gestión de Estado:** Zustand 5.0.6
- **Formularios:** React Hook Form 7.60.0 + Zod 4.0.5
- **Iconos:** Lucide React 0.525.0
- **PWA:** next-pwa 5.6.0

#### Backend
- **Base de Datos:** PostgreSQL (Supabase)
- **ORM:** Prisma 6.11.1
- **Autenticación:** NextAuth.js 4.24.11
- **Almacenamiento:** Supabase Storage
- **Seguridad:** bcrypt 6.0.0

#### Testing & Development
- **Testing:** Jest 30.0.4 + React Testing Library 16.3.0
- **Linting:** ESLint + Next.js Config
- **Package Manager:** npm

---

## 📁 Estructura de Carpetas Actual

```
bnpl.neppi.io/
├── src/
│   ├── app/                          # App Router de Next.js
│   │   ├── (auth)/                   # Grupo de rutas de autenticación
│   │   │   └── forgot-password/      # Recuperación de contraseña
│   │   ├── (customer-dashboard)/     # Dashboard del comprador
│   │   ├── (merchant-dashboard)/     # Dashboard del vendedor
│   │   ├── (neppi-admin)/            # Dashboard de administrador
│   │   ├── customer-onboarding/      # Onboarding de compradores
│   │   ├── merchant-onboarding/      # Onboarding de vendedores
│   │   ├── api/                      # API Routes
│   │   │   ├── auth/[...nextauth]/   # NextAuth endpoints
│   │   │   └── v1/                   # API versionada v1
│   │   │       ├── credit-applications/
│   │   │       ├── customer/
│   │   │       ├── merchant/
│   │   │       └── merchants/
│   │   ├── layout.tsx                # Layout principal
│   │   ├── page.tsx                  # Página de login
│   │   ├── globals.css               # Estilos globales
│   │   └── providers.tsx             # Providers de contexto
│   ├── components/
│   │   ├── auth/                     # Componentes de autenticación
│   │   │   ├── LoginForm.tsx
│   │   │   └── MarketingSection.tsx
│   │   ├── layout/                   # Componentes de layout
│   │   └── ui/                       # Componentes UI (Shadcn)
│   ├── lib/
│   │   ├── schemas/                  # Esquemas de validación Zod
│   │   ├── store/                    # Stores de Zustand
│   │   ├── utils/                    # Utilidades
│   │   ├── scoring-api-service.ts    # Servicio de scoring
│   │   ├── supabase.ts               # Cliente de Supabase
│   │   └── utils.ts                  # Funciones de utilidad
│   ├── types/                        # Definiciones de tipos TypeScript
│   └── middleware.ts                 # Middleware de autenticación
├── prisma/
│   ├── migrations/                   # Migraciones de BD
│   ├── schema.prisma                 # Esquema de Prisma
│   └── seed.ts                       # Script de seed
├── public/                           # Archivos estáticos
├── tests/                            # Tests unitarios
└── docs_dev_old/                     # Documentación antigua
```

---

## 🗄️ Modelo de Datos Actual (Prisma Schema)

### Tablas Implementadas

#### 1. **User** (Usuarios)
```prisma
- id: UUID (PK)
- email: String (único)
- name: String?
- last_name: String?
- phone_number: String? (único)
- password: String (hasheado)
- role: Role (NEPPI_ADMIN | MERCHANT_ADMIN | CUSTOMER_ADMIN)
- is_active: Boolean
- last_login: DateTime?
- ip_created: String?
- created_at: DateTime
- updated_at: DateTime
```

#### 2. **Merchant** (Comercios/Vendedores)
```prisma
- id: UUID (PK)
- name: String (único)
- rif: String (único)
- status: MerchantStatus (PENDING | APPROVED | REJECTED)
- bank_account_info: Json?
- created_at: DateTime
- updated_at: DateTime
```

#### 3. **Customer** (Compradores)
```prisma
- id: UUID (PK)
- name: String (único)
- rif: String (único)
- credit_level: CreditLevel (BRONZE | SILVER | GOLD | PLATINUM)
- credit_limit: Decimal(10,2)
- available_credit: Decimal(10,2)
- created_at: DateTime
- updated_at: DateTime
```

#### 4. **CreditLineApplication** (Solicitudes de Crédito)
```prisma
- id: UUID (PK)
- customer_id: String (FK → Customer)
- status: ApplicationStatus (PENDING | APPROVED | REJECTED)
- documents: Json?
- submitted_at: DateTime
- processed_at: DateTime?
- approved_credit_limit: Decimal(10,2)?
- created_at: DateTime
- updated_at: DateTime
```

#### 5. **MerchantUser** (Relación Usuario-Comercio)
```prisma
- user_id: String (PK, FK → User)
- merchant_id: String (PK, FK → Merchant)
- role: MerchantRole (ADMIN | OPERATOR | VIEWER)
- created_at: DateTime
- updated_at: DateTime
```

#### 6. **CustomerUser** (Relación Usuario-Comprador)
```prisma
- user_id: String (PK, FK → User)
- customer_id: String (PK, FK → Customer)
- role: CustomerRole (ADMIN | FINANCE | BUYER)
- created_at: DateTime
- updated_at: DateTime
```

#### 7. **Purchase** (Compras)
```prisma
- id: UUID (PK)
- customer_id: String (FK → Customer)
- merchant_id: String (FK → Merchant)
- amount: Decimal(10,2)
- initial_payment_percentage: Decimal(5,2)
- initial_payment_amount: Decimal(10,2)
- remaining_amount: Decimal(10,2)
- status: PurchaseStatus (PENDING | COMPLETED | CANCELLED)
- purchase_date: DateTime
- created_at: DateTime
- updated_at: DateTime
```

#### 8. **Installment** (Cuotas)
```prisma
- id: UUID (PK)
- purchase_id: String (FK → Purchase)
- amount: Decimal(10,2)
- due_date: DateTime
- status: InstallmentStatus (PENDING | PAID | OVERDUE)
- installment_number: Int
- created_at: DateTime
- updated_at: DateTime
```

#### 9. **Payment** (Pagos)
```prisma
- id: UUID (PK)
- installment_id: String (FK → Installment)
- amount: Decimal(10,2)
- payment_date: DateTime
- method: String?
- transaction_id: String?
- created_at: DateTime
- updated_at: DateTime
```

### Enums Definidos
```typescript
Role: NEPPI_ADMIN | MERCHANT_ADMIN | CUSTOMER_ADMIN
MerchantStatus: PENDING | APPROVED | REJECTED
CreditLevel: BRONZE | SILVER | GOLD | PLATINUM
ApplicationStatus: PENDING | APPROVED | REJECTED
MerchantRole: ADMIN | OPERATOR | VIEWER
CustomerRole: ADMIN | FINANCE | BUYER
PurchaseStatus: PENDING | COMPLETED | CANCELLED
InstallmentStatus: PENDING | PAID | OVERDUE
```

---

## ✅ Módulos Implementados

### 1. **Módulo de Autenticación** ✅
**Estado:** Completo
- ✅ Página de login con diseño de dos columnas
- ✅ Componente `LoginForm` con validación Zod
- ✅ Componente `MarketingSection` con branding
- ✅ Integración con NextAuth.js
- ✅ Autenticación por email/contraseña
- ✅ Hashing de contraseñas con bcrypt
- ✅ Gestión de sesiones con JWT
- ✅ Redirección automática por rol
- ✅ Página de recuperación de contraseña (forgot-password)
- ✅ Middleware de protección de rutas
- ✅ Logout funcional

**Archivos Clave:**
- `src/app/page.tsx` - Página principal de login
- `src/components/auth/LoginForm.tsx` - Formulario de login
- `src/components/auth/MarketingSection.tsx` - Sección de marketing
- `src/app/api/auth/[...nextauth]/route.ts` - Configuración NextAuth
- `src/middleware.ts` - Middleware de autenticación

### 2. **Módulo de Onboarding - Comprador** ✅
**Estado:** Completo (UI y API)
- ✅ Formulario multi-paso de solicitud de crédito
- ✅ Carga de documentos KYB a Supabase Storage
- ✅ API endpoint `/api/v1/credit-applications`
- ✅ Validación con Zod
- ✅ Integración simulada con motor de scoring
- ✅ Asignación automática de nivel de crédito

**Archivos Clave:**
- `src/app/customer-onboarding/onboarding/page.tsx`
- `src/app/api/v1/credit-applications/route.ts`
- `src/lib/scoring-api-service.ts`

### 3. **Módulo de Onboarding - Comercio** ✅
**Estado:** Completo (Formulario básico)
- ✅ Formulario de registro de comercio
- ✅ API de registro `/api/v1/merchant`
- ✅ Estado de solicitud (PENDING)

**Archivos Clave:**
- `src/app/merchant-onboarding/onboarding/page.tsx`
- `src/app/api/v1/merchant/route.ts`

### 4. **Dashboards Básicos** ✅
**Estado:** Implementados (básicos)

#### Dashboard NEPPI_ADMIN
- ✅ Layout con navegación
- ✅ Vista de solicitudes de comercios pendientes
- ✅ Aprobación/rechazo de comercios

#### Dashboard MERCHANT_ADMIN
- ✅ Layout con navegación
- ✅ Vista básica de estado de afiliación

#### Dashboard CUSTOMER_ADMIN
- ✅ Layout con navegación
- ✅ Vista básica de línea de crédito

**Archivos Clave:**
- `src/app/(neppi-admin)/layout.tsx`
- `src/app/(merchant-dashboard)/merchant-dashboard/page.tsx`
- `src/app/(customer-dashboard)/customer-dashboard/page.tsx`

### 5. **Sistema de Layout y Navegación** ✅
**Estado:** Completo
- ✅ Layout reutilizable con menú lateral
- ✅ Menú superior con información de usuario
- ✅ Navegación responsive
- ✅ Logout integrado

---

## 🚧 Funcionalidades Parcialmente Implementadas

### 1. **Gestión de Usuarios Extra**
**Estado:** No implementado
- ❌ CRUD de usuarios MERCHANT_EXTRA
- ❌ CRUD de usuarios CUSTOMER_EXTRA
- ❌ Sistema de permisos por módulo
- ❌ Tabla `modulo` no existe
- ❌ Tabla `roles` simplificada

### 2. **Módulo de Ventas/Compras**
**Estado:** Modelo de datos creado, sin UI
- ✅ Tablas: Purchase, Installment, Payment
- ❌ UI de "Nueva Venta" para comercios
- ❌ Cálculo automático de cuotas
- ❌ Validación de crédito disponible
- ❌ Aceptación de compras por QR/Token

### 3. **Módulo de Pagos y Conciliación**
**Estado:** No implementado
- ❌ Formulario de registro de pagos
- ❌ Subida de comprobantes
- ❌ Conciliación manual de pagos
- ❌ Actualización de crédito disponible

### 4. **Módulo de Gestión de Cartera**
**Estado:** No implementado
- ❌ Vista de todas las compras (NEPPI_ADMIN)
- ❌ Vista de ventas por comercio
- ❌ Vista de compras por cliente
- ❌ Filtros y exportación

### 5. **Módulo de Mora y Cobranza**
**Estado:** No implementado
- ❌ Vista de cuotas vencidas
- ❌ Lógica automática de vencimiento
- ❌ Sistema de notificaciones
- ❌ Cálculo de penalidades

---

## ❌ Funcionalidades NO Implementadas

### 1. **Sistema de Multimoneda (USD/Bs)**
- ❌ Tabla `parametros` no existe
- ❌ Campo `tasa_bcv` no existe
- ❌ CRON job para actualizar tasa BCV
- ❌ Conversión automática de montos

### 2. **Sistema de Comisiones**
- ❌ Tabla `commissions` no existe
- ❌ Cálculo de comisiones por venta
- ❌ Vista de comisiones para comercios
- ❌ Registro de pagos de comisiones
- ❌ Vista de cuentas por cobrar para Neppi

### 3. **Sistema de Niveles y Gamificación Completo**
- ❌ Tabla `level` no existe
- ❌ Configuración de niveles desde UI
- ❌ Lógica de subida de nivel automática
- ❌ Puntos y logros

### 4. **Gestión de Sucursales y Cajas**
- ❌ Tabla `sucursales` no existe
- ❌ Tabla `terminal` (cajas) no existe
- ❌ CRUD de sucursales
- ❌ CRUD de cajas
- ❌ Asignación de usuarios a sucursales/cajas

### 5. **Sistema de Categorías**
- ❌ Tabla `categories` no existe
- ❌ Categorización de comercios
- ❌ Categorización de compradores
- ❌ Filtros por categoría

### 6. **Módulo de Búsqueda de Proveedores**
- ❌ Vista de galería de comercios
- ❌ Filtros por rubro/categoría
- ❌ Ficha de comercio con contacto
- ❌ Historial de proveedores del comprador

### 7. **CRON Jobs**
- ❌ Actualización de tasa BCV
- ❌ Marcado automático de cuotas vencidas
- ❌ Envío de recordatorios de pago
- ❌ Cálculo diario de comisiones

### 8. **Sistema de Notificaciones**
- ❌ Email notifications
- ❌ WhatsApp notifications
- ❌ SMS notifications

### 9. **Reportes y Analytics**
- ❌ KPIs en dashboards
- ❌ Gráficos con Recharts
- ❌ Exportación a Excel/PDF
- ❌ Reportes de cartera

### 10. **Apificación para Consumo Externo**
- ❌ Autenticación por API Key
- ❌ Documentación de API
- ❌ Endpoints públicos para apps móviles
- ❌ Webhooks

---

## 🔒 Seguridad Implementada

### Implementado ✅
- ✅ Hashing de contraseñas (bcrypt)
- ✅ Autenticación con NextAuth.js
- ✅ Sesiones JWT
- ✅ Middleware de protección de rutas
- ✅ Validación de datos con Zod (frontend y algunos endpoints)
- ✅ Variables de entorno para secretos

### No Implementado ❌
- ❌ Row Level Security (RLS) en Supabase
- ❌ Multi-tenancy estricto (filtrado por merchant_id/customer_id en queries)
- ❌ Protección CSRF
- ❌ Rate limiting en APIs
- ❌ Autenticación de dos factores (2FA)
- ❌ API Key authentication para consumo externo

---

## 🎨 UI/UX Implementada

### Diseño Actual
- **Paleta de Colores:** Morado (#6D28D9) como color principal
- **Estilo:** Moderno, limpio, inspirado en FinTechs como Nubank
- **Responsive:** Sí, diseño adaptable a móviles y tablets
- **Componentes UI:** Shadcn/ui (botones, inputs, cards, dialogs)
- **PWA:** Configurado con next-pwa

### Páginas con UI Completa
1. ✅ Login (diseño de dos columnas)
2. ✅ Forgot Password
3. ✅ Onboarding Comprador (formulario multi-paso)
4. ✅ Onboarding Comercio (formulario básico)
5. ✅ Dashboards básicos (con layout y menú)

---

## 📊 Estado del Testing

### Testing Configurado
- ✅ Jest configurado
- ✅ React Testing Library instalado
- ✅ Jest environment jsdom configurado

### Tests Escritos
- ❌ No hay tests unitarios implementados
- ❌ No hay tests de integración
- ❌ No hay tests E2E

---

## 🔄 Estado del Proyecto según Planificación Original

### Fase 1: MVP - Ecosistema de Crédito Fundamental ✅ (Parcial)

#### Módulo 1: Plataforma y Autenticación ✅ (Completo)
- ✅ Configuración del proyecto
- ✅ Configuración PWA
- ✅ Estructura de directorios
- ✅ Estilos y UI base
- ✅ Diseño de página de login
- ✅ Base de datos y ORM (Prisma)
- ✅ Autenticación y autorización (NextAuth)
- ✅ Implementación del módulo de login
- ✅ Implementación de "Olvidé contraseña"

#### Módulo 2: Onboarding Automatizado del Comprador ✅ (Completo)
- ✅ UI del Onboarding
- ✅ Carga de archivos
- ✅ API de solicitud
- ✅ Servicio de scoring (simulado)
- ✅ Lógica de asignación de nivel
- ✅ Dashboard del comprador (básico)

#### Módulo 3: Onboarding de Comercios ✅ (Completo)
- ✅ UI y API de afiliación
- ✅ Aprobación (Portal Neppi)
- ✅ Dashboard básico del comercio
- ✅ Dashboard básico del administrador

#### Módulo de Layout y Navegación ✅ (Completo)
- ✅ DashboardLayout creado
- ✅ Logout implementado
- ✅ Layout integrado en dashboards
- ✅ Rutas actualizadas
- ✅ Middleware ajustado

### Fase 1.5: Consolidación y Mejoras Clave ⚠️ (Parcial)

#### Módulo: Pruebas y Estabilidad
- ✅ Middleware ajustado
- ✅ Script de seed para NEPPI_ADMIN creado
- ⚠️ Pruebas de login (no hay tests automatizados)

#### Módulo: Mejoras de Base de Datos y Roles
- ✅ Modelo de Usuario ampliado
- ❌ Lógica de roles no refactorizada

#### Módulo: Mejoras de Onboarding y Dashboards
- ❌ UX de onboarding no refinada
- ❌ Dashboards no enriquecidos con KPIs

---

## 📋 Diferencias con el PRD v1.0

### Modelo de Datos
El esquema actual es una **versión simplificada** del PRD. Faltan las siguientes tablas:

**Tablas Faltantes:**
1. `level` - Configuración de niveles de crédito
2. `modulo` - Módulos del sistema para permisos
3. `roles` - Sistema de permisos granular (existe pero simplificado)
4. `sucursales` - Sucursales de vendedores
5. `terminal` - Cajas/terminales
6. `parametros` - Parámetros del sistema (tasa BCV, etc.)
7. `commissions` - Configuración de comisiones
8. `categories` - Categorías de comercios/compradores
9. `customer_merchant` - Relación histórica comprador-comercio

**Campos Faltantes en Tablas Existentes:**

**User:**
- Faltan: `tipo_doc_identidad`, `nro_doc_identidad`, `procedencia_de_registro`, `fecha_registro`, `ip_registro`, `fecha_eliminacion`, `ip_eliminacion`, `is_acepta_terminos`, `fecha_acepta_terminos`, `ip_acepta_terminos`, `is_acepta_boletin`, `fecha_acepta_boletin`, `ip_acepta_boletin`, `pais`, `ciudad`, `is_neppi_user`, `merchant_id`, `customer_id`, `sucursal_id`, `terminal_id`

**Merchant:**
- Faltan: `commission_id`, `commission_rate`, `credit_days`, `categories_id`, y muchos campos de onboarding detallado (direccion_fiscal, fecha_constitucion, telefono_empresa, etc.)

**Customer:**
- Faltan: `level_id` (FK a level), `credit_inicial`, `nro_credit_scoring`, `status_scoring`, `status_line_credit`, `categories_id`, y campos de onboarding detallado

**Purchase:**
- Faltan: `total_amount_bs`, `total_amount_usd`, `financed_amount_usd`, `unfinanced_amount_usd`, `tasa_bcv`

**Installment:**
- Faltan: `amount_bs`

### Flujos de Usuario
Solo están implementados parcialmente los flujos 1 y 2 (Onboarding). Los flujos 3 (Ciclo de Compra) y 4 (Ciclo de Pago) NO están implementados en UI.

### Roles
El sistema actual solo tiene 3 roles principales (NEPPI_ADMIN, MERCHANT_ADMIN, CUSTOMER_ADMIN). Los roles EXTRA dinámicos del PRD no están implementados.

---

## 🎓 Lecciones Aprendidas y Observaciones

### Fortalezas del Código Actual
1. ✅ **Buena estructura de carpetas** siguiendo el patrón de App Router de Next.js
2. ✅ **Uso consistente de TypeScript** con tipado estricto
3. ✅ **Componentización adecuada** de la UI
4. ✅ **Validación con Zod** implementada en varios puntos
5. ✅ **Middleware de autenticación** bien estructurado
6. ✅ **Esquema de Prisma** limpio y organizado
7. ✅ **Diseño UI atractivo** y profesional

### Áreas de Mejora
1. ⚠️ **Falta de tests unitarios** - No hay cobertura de tests
2. ⚠️ **Modelo de datos incompleto** - Faltan muchas tablas del PRD
3. ⚠️ **Seguridad multi-tenant** - No hay RLS en Supabase
4. ⚠️ **Módulos de negocio** - Ventas, pagos, cobranza no implementados
5. ⚠️ **CRON jobs** - No hay automatizaciones
6. ⚠️ **Sistema de notificaciones** - No implementado
7. ⚠️ **Reportes y analytics** - No hay visualización de datos
8. ⚠️ **Documentación de código** - Comentarios mínimos

### Deuda Técnica Identificada
1. **Esquema de BD incompleto** respecto al PRD
2. **Falta de permisos granulares** (sistema de módulos/roles)
3. **Sin sistema de multimoneda** (USD/Bs)
4. **Sin lógica de gamificación completa**
5. **Sin CRON jobs** para procesos automáticos
6. **Sin apificación** para consumo externo

---

## 📈 Estimación de Completitud del MVP

| Módulo/Fase | Completitud | Notas |
|-------------|-------------|-------|
| Fase 0: Fundación | 90% | Solo falta configuración PWA final |
| Fase 1: Autenticación y Onboarding | 70% | Onboarding básico completo, falta refinamiento |
| Fase 2: Portal NEPPI_ADMIN | 30% | Solo aprobación de comercios |
| Fase 3: Ciclo de Negocio | 5% | Solo modelo de datos |
| Fase 4: Portales de Gestión | 10% | Solo layouts básicos |
| Fase 5: Backend y Cierre | 0% | No iniciado |
| **TOTAL MVP** | **~35%** | Fundación sólida, falta desarrollo de negocio |

---

## 🚀 Conclusiones

### Estado Actual
El proyecto Neppi actual tiene una **base sólida** en términos de:
- Infraestructura técnica (Next.js, Prisma, NextAuth)
- Autenticación y gestión de sesiones
- UI/UX moderno y atractivo
- Onboarding básico de usuarios

Sin embargo, **le faltan componentes críticos** para ser un MVP funcional:
- Sistema completo de compras y ventas
- Módulo de pagos y conciliación
- Gestión de cartera y mora
- Sistema de comisiones
- Multimoneda
- CRON jobs y automatizaciones
- Reportes y analytics

### Recomendación
Para la refactorización, se debe:
1. **Reutilizar** la base de autenticación y UI
2. **Completar** el modelo de datos según PRD
3. **Implementar** los módulos de negocio faltantes (Fases 3-5 del PLANNING.md)
4. **Agregar** testing desde el inicio
5. **Implementar** RLS y multi-tenancy
6. **Crear** CRON jobs para automatizaciones

---

**Próximo Paso:** Crear `resumen-refactorizacion.md` con la estrategia detallada de cómo abordar estos gaps.
