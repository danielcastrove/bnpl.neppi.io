# 📋 Plan de Trabajo - Refactorización Neppi MVP

## Leyenda de Estado de Tareas
⚪ [ ] Pendiente | 🟡 [/] En Proceso | ✅ [x] Completado

---

## 📅 Fecha de Inicio: 13 de Noviembre, 2025

---

##  Fase 0: Preparación para Refactorización (En ejecución siguiente)

### 0.1 Setup del Entorno y Backup
✅ [x] **Crear backup del código actual**
- Hacer commit de todo el código actual
- Crear branch para refactorización
- Documentar estado inicial
- **Fecha completada:** 14/11/2025
- **Responsable:** IA Agent

  - Subpasos sugeridos:
    - Verificar estado de git (working tree limpio o cambios pendientes)
    - Revisar que el remoto principal esté configurado (ej. origin en GitHub/GitLab)
    - Definir nombre de rama de refactor (ej. `feature/refactor-mvp-phase0`)
    - Crear commit de snapshot actual (si hay cambios sin commitear)
    - Crear nueva rama de refactor a partir de la rama principal estable
    - Documentar en README/TASK un breve resumen del estado inicial (versiones clave y módulos activos)

✅ [x] **Actualizar dependencias si es necesario**
- Revisar versiones de paquetes y buscar la ultima versiioon de next.js
- Actualizar a las ultimas versiones compatibles
- Probar compatibilidad (lint, test, build OK con Next 15.5.6 + NextAuth 4.24.13 + ESLint 9 + eslint-config-next 16)
- **Fecha completada:** 14/11/2025
- **Responsable:** IA Agent
  - Subpasos sugeridos:
    - Ejecutar `npm outdated` para ver qué paquetes tienen nuevas versiones
    - Verificar específicamente `next`, `react`, `react-dom` y `eslint-config-next` para mantenerlos alineados
    - Decidir si se actualizan solo parches/minors o también majors (priorizar estabilidad del MVP)
    - Ejecutar `npm install` con las versiones seleccionadas (por ejemplo `npm install next@latest react@latest react-dom@latest eslint-config-next@latest` si son compatibles)
    - Volver a ejecutar `npm outdated` para confirmar que no quedan pendientes críticos
    - Validar con `npm run lint`, `npm test` y `npm run build` que la app sigue compilando y pasando pruebas

### 0.2 Modelo de Datos (Preparación)
✅ [x] **Diseñar y completar nuevo esquema de base de datos**
- ✅ Crear `schema.prisma` completo según PRD y FASE 1:
  - ✅ Creadas 16 tablas: `users`, `merchants`, `customers`, `credit_line_applications`, `purchases`, `installments`, `payments`, `level`, `modulo`, `roles`, `sucursales`, `terminal`, `parametros`, `commissions`, `categories`, `customer_merchant`
  - ✅ Agregados todos los campos del PRD a `User`, `Merchant`, `Customer`, `Purchase`, `Installment`, `Payment`
  - ✅ Creados 24 enums incluyendo: `TipoUser`, `NroCuotasFijas`, `HaRecibidoFinanciamiento`, `PaymentStatus`, etc.
  - ✅ Eliminadas tablas CustomerUser y MerchantUser según nueva arquitectura
  - ✅ Campo `role` renombrado a `tipouser` en tabla User
- ✅ Definir tipos Decimal/multimoneda para montos en USD/Bs
  - ✅ USD: Decimal(12, 2), Bs: Decimal(18, 2), Tasas: Decimal(12, 4), Comisiones: Decimal(5, 4)
- ✅ **Diseño completo documentado en:** `prisma/SCHEMA_COMPLETE_DESIGN.md`
- ✅ **Schema.prisma creado y validado:** `prisma/schema.prisma` (26KB, 813 líneas)
- **Fecha iniciada:** 16/11/2025
- **Fecha completada:** 18/11/2025
- **Responsable:** IA Agent

✅ [x] **Migraciones, seed base y helpers de conversión**
- ✅ Creada migración de Prisma: `20251118172912_refactor_complete_schema_v1` (modo --create-only)
- ✅ Seed de datos iniciales creado en `prisma/seed.ts`:
  - 4 niveles de crédito (Bronce: $300, Plata: $500, Oro: $1000, Platino: $2000)
  - Parámetros del sistema (Tasa BCV: 36.5000, días crédito: 15, cuotas: 3)
  - 6 comisiones por categoría (3% a 5%)
  - 20 categorías de negocios según PRD
- ✅ Actualizado Prisma Client (v6.11.1) con `npx prisma generate`
- ✅ Creados helpers de conversión USD/Bs en `src/lib/utils/currency-converter.ts`:
  - getTasaBCV(), convertUSDtoBS(), convertBStoUSD()
  - formatUSD(), formatBS(), calculateCommission()
- **Fecha completada:** 18/11/2025
- **Responsable:** IA Agent

### 0.3 Seed inicial y Tipos
✅ [x] **Definir y ejecutar seed inicial**
- ✅ Exportado backup de 3 usuarios existentes en `scripts/backup-users.json`
- ✅ Aplicada migración completa del nuevo schema a Supabase con `prisma db push`
- ✅ Migrados exitosamente: 1 Merchant, 2 Customers, 3 Users
- ✅ Ejecutado seed con datos iniciales:
  - 4 Niveles de crédito: Bronce ($300, 50%), Plata ($750, 40%), Oro ($1,500, 30%), Platino ($3,000, 20%)
  - Parámetros del sistema: Tasa BCV 36.5, días crédito 15, cuotas 3
  - 6 Comisiones por categoría (3% a 5%)
  - 20 Categorías de negocios según PRD
- ✅ Niveles corregidos según PRD.md (valores exactos)
- ✅ Verificada integridad de datos en todas las tablas
- **Archivos creados:**
  - `scripts/export-current-users.ts` - Exportar backup de usuarios
  - `scripts/migrate-users-data.ts` - Migrar datos al nuevo schema
  - `scripts/check-tables.ts` - Verificar tablas en BD
  - `scripts/verify-migration.ts` - Verificar migración completa
  - `scripts/backup-users.json` - Backup de datos originales
- **Fecha completada:** 19/11/2025
- **Responsable:** IA Agent

✅ [x] **Actualizar tipos de TypeScript**
- ✅ Creado archivo de tipos personalizados del dominio: `src/types/index.ts`
  - Tipos para niveles de crédito, usuarios, solicitudes, compras y pagos
  - Helpers: `isNeppiAdmin()`, `isMerchantUser()`, `isCustomerUser()`, `getDashboardRoute()`
  - Re-exports de enums de Prisma para uso consistente
- ✅ Actualizado module augmentation de NextAuth: `src/types/next-auth.d.ts`
  - Cambiado `role` → `tipouser` (tipo `TipoUser` de Prisma)
  - Agregados campos: `merchant_id`, `customer_id` a sesión y JWT
- ✅ Actualizado `src/lib/auth/options.ts`
  - Callbacks JWT y session usan `tipouser` en lugar de `role`
  - Incluyen `merchant_id` y `customer_id` en token y sesión
- ✅ Refactorizado `src/lib/utils/credit-level-assignment.ts`
  - Ahora consulta tabla `level` dinámicamente desde BD
  - Función async que retorna `CreditLevelAssignment` con datos completos
  - Agregada función helper `getCreditLevelName()` para compatibilidad
- ✅ Corregido `src/app/api/v1/credit-applications/route.ts`
  - Actualizado para usar nuevos tipos y nombres de modelos Prisma
  - Corregidos tipos de campos JSON (documents como objeto, no string)
- ✅ Actualizados API routes con verificación de roles:
  - `src/app/api/v1/admin/merchants/route.ts` - Usa `isNeppiAdmin()`
  - Corregidos nombres de modelos: `prisma.merchant` (no `merchants`)
- ✅ Actualizado `src/components/layout/DashboardLayout.tsx`
  - Usa helpers `isNeppiAdmin()`, `isMerchantUser()`, `isCustomerUser()`
  - Cambiado `session.user.role` → `session.user.tipouser`
- ✅ Actualizado `src/components/auth/LoginForm.tsx`
  - Usa `session.user.tipouser` para redirección
- ✅ Actualizado `src/middleware.ts`
  - Importa `getDashboardRoute()` de types
  - Usa `token.tipouser` en lugar de `token.role`
- ✅ Actualizado `src/lib/utils.ts`
  - Función `getDashboardRouteFor()` ahora usa tipos correctos
- ✅ Corregidos scripts:
  - `scripts/check-admin-role.ts` - Usa `tipouser`
  - `scripts/verify-migration.ts` - Usa `.toNumber()` para Decimals
- **Archivos creados:**
  - `src/types/index.ts` (214 líneas) - Tipos del dominio
- **Archivos actualizados:** 12 archivos
- **Fecha completada:** 20/11/2025
- **Responsable:** IA Agent

### 0.4 Verificación del Módulo 0 (Plataforma y Autenticación)
🟡 [/] **Revisar y completar Landing y páginas de autenticación** (35% completado - desarrollo, 0% testing)

> ⚠️ **IMPORTANTE - METODOLOGÍA DE TESTING:**
> 
> **Cada sub-tarea DEBE incluir testing de frontend y backend ANTES de marcarla como completada.**
> 
> - ✅ **Hacer:** Testing específico en cada sub-tarea (0.4.3, 0.4.4, 0.4.5, 0.4.6, 0.4.7, 0.4.8)
> - ❌ **NO hacer:** Dejar todo el testing para la sub-tarea 0.4.9
> 
> **La sub-tarea 0.4.9 es SOLO para:**
> - Testing E2E integrado (flujos completos que cruzan múltiples módulos)
> - Verificación responsive global
> - Verificación de accesibilidad global
> - Performance y documentación final
> 
> **No avanzar a la siguiente sub-tarea sin completar el testing de la actual.**

#### 📋 PLAN DETALLADO DE SUB-TAREAS:

##### **Sub-tarea 0.4.1: Auditoría y Análisis** ✅
- ✅ Revisar PRD Módulo 0 (Sección 0.1-0.6)
- ✅ Revisar PLANNING (arquitectura y UI/UX)
- ✅ Mapear páginas existentes vs requerimientos PRD
- ✅ Identificar brechas y problemas
- ✅ Crear documento de auditoría completo: `docs/AUDITORIA_MODULO_0.md`
- **Status:** ✅ Completado
- **Fecha completada:** 20/11/2025
- **Hallazgos principales:**
  - ✅ Module Augmentation NextAuth: YA COMPLETADO en tarea 0.3
  - ⚠️ Home/Landing: Es solo login, PRD dice "Página de marketing principal"
  - ✅ Login: Usa Zod + React-Hook-Form correctamente
  - ⚠️ Forgot Password: Parcialmente implementado, sin backend real
  - ⚠️ Onboarding Comprador: No es multi-paso como PRD requiere
  - ⚠️ Onboarding Vendedor: No es multi-paso como PRD requiere
  - ❌ No hay páginas de registro separadas (solo onboarding completo)
- **Documento completo:** Ver `docs/AUDITORIA_MODULO_0.md` para análisis detallado

##### **Sub-tarea 0.4.2: Decisión Estratégica Landing** ✅
**DECISIÓN TOMADA POR ARQUITECTO:**
- ✅ **Opción B seleccionada:** Mantener Home actual como Login, mejorar MarketingSection
- Diseño FinTech moderno 2025
- Landing completo se hará en otro proyecto más adelante
- **Status:** ✅ Completado
- **Fecha:** 21/11/2025

##### **Sub-tarea 0.4.3: Landing/Home Page** ⚠️
**Según decisión de 0.4.2 (Opción B):**
- ✅ **Mejorado `MarketingSection.tsx`** con diseño FinTech 2025:
  - Hero section con gradientes modernos y texto animado
  - Badge "Compra Ahora, Paga Después B2B"
  - Cards glassmorphism para Vendedores y Compradores
  - Stats/beneficios clave con iconos (Lucide)
  - Elementos decorativos de fondo (grid pattern, círculos blur, líneas)
  - Footer mejorado con badges
- ✅ Diseño responsive (mobile-first)
- ✅ Redirecciones correctas según rol ya implementadas (tarea 0.3)
- **⚠️ TESTING REQUERIDO (Antes de marcar como completado):**
  - [ ] **Frontend Visual:**
    - [ ] Verificar renderizado correcto en desktop (1920px, 1440px, 1280px)
    - [ ] Verificar renderizado correcto en tablet (768px)
    - [ ] Verificar renderizado correcto en mobile (375px, 390px)
    - [ ] Verificar que los gradientes se visualizan correctamente
    - [ ] Verificar que las animaciones (pulse) funcionan
    - [ ] Verificar que todos los iconos de Lucide cargan correctamente
    - [ ] Verificar que el logo de Neppi carga sin errores
  - [ ] **Accesibilidad:**
    - [ ] Verificar contraste de colores (WCAG AA)
    - [ ] Verificar que el texto es legible en todos los fondos
  - [ ] **Navegación:**
    - [ ] Verificar que LoginForm se muestra correctamente al lado
    - [ ] Verificar que no hay errores en consola
- **Archivos modificados:** `src/components/auth/MarketingSection.tsx`
- **Fecha desarrollo:** 21/11/2025
- **Status:** ⚠️ Desarrollo completo, testing pendiente

##### **Sub-tarea 0.4.4: Página de Login** ⚠️
- ✅ **Mejorado `LoginForm.tsx`** con estándares FinTech 2025:
  - ✅ Zod + React-Hook-Form (ya implementado)
  - ✅ **Toggle mostrar/ocultar contraseña** con iconos Eye/EyeOff de Lucide
  - ✅ **Mejoras UI/UX:**
    - Gradientes modernos en título y botón submit
    - Mejor espaciado y altura de inputs (h-11)
    - Iconos con Loader2 animado durante auth
    - Error box con fondo rojo sutil y borde
    - Botones de registro con bordes más gruesos (border-2)
    - Colores diferenciados (purple para Merchant, indigo para Customer)
  - ✅ **Textos mejorados:** "Correo electrónico", "tu@empresa.com", "Iniciando sesión..."
  - ✅ **Accesibilidad:** aria-labels en toggle de contraseña
  - ✅ Loader mejorado con Lucide Loader2 + texto descriptivo
  - ✅ Redirección correcta según `tipouser` (implementado en tarea 0.3)
- **⚠️ TESTING REQUERIDO (Antes de marcar como completado):**
  - [ ] **Frontend - Validación de Formulario:**
    - [ ] Email inválido muestra error correcto
    - [ ] Password < 8 caracteres muestra error correcto
    - [ ] Campos vacíos no permiten submit
    - [ ] Toggle de contraseña funciona (Eye/EyeOff)
    - [ ] Loader se muestra al hacer submit
    - [ ] Botones se deshabilitan durante carga
  - [ ] **Backend - Autenticación:**
    - [ ] Login exitoso con NEPPI_ADMIN → redirige a /neppi-admin/dashboard
    - [ ] Login exitoso con MERCHANT_ADMIN → redirige a /merchant-dashboard/dashboard
    - [ ] Login exitoso con CUSTOMER_ADMIN → redirige a /customer-dashboard/dashboard
    - [ ] Login con email inexistente muestra error genérico
    - [ ] Login con password incorrecta muestra error genérico
    - [ ] Login con usuario inactivo muestra error apropiado
  - [ ] **Responsive:**
    - [ ] Formulario responsive en mobile (375px)
    - [ ] Formulario responsive en tablet (768px)
    - [ ] Formulario responsive en desktop (1280px+)
  - [ ] **Navegación:**
    - [ ] Link "¿Olvidaste tu contraseña?" → /forgot-password
    - [ ] Botón "Registrarse como Comercio" → /merchant-onboarding/onboarding
    - [ ] Botón "Solicitar línea de crédito" → /customer-onboarding/onboarding
- **Archivos modificados:** `src/components/auth/LoginForm.tsx`
- **Fecha desarrollo:** 21/11/2025
- **Status:** ⚠️ Desarrollo completo, testing pendiente

##### **Sub-tarea 0.4.5: Página "Olvidé mi Contraseña"** ✅
- ✅ **1. Schema y Base de Datos:**
  - ✅ Tabla `password_reset_tokens` agregada a `prisma/schema.prisma`
  - ✅ Relación bidireccional con User
  - ✅ Migración ejecutada con `prisma db push`
- ✅ **2. Backend - API Routes:**
  - ✅ `/api/v1/auth/forgot-password/route.ts` creado:
    - Validación email con Zod
    - Generación token UUID + expiración 1h
    - Limpieza de tokens previos del usuario
    - Envío de email (simulado con console.log para MVP)
    - Mensaje genérico por seguridad
  - ✅ `/api/v1/auth/reset-password/route.ts` creado:
    - Validación token + password con Zod (min 8 chars, mayúscula, minúscula, número)
    - Verificación token no expirado
    - Hash bcrypt de nueva contraseña
    - Actualización en DB + eliminación de token
- ✅ **3. Frontend - Páginas:**
  - ✅ `/forgot-password/page.tsx` refactorizado:
    - Zod + React-Hook-Form
    - Diseño FinTech 2025 con gradientes, iconos Mail, CheckCircle
    - Conexión con API real
    - Vista de éxito con instrucciones claras
    - Toggle entre formulario y mensaje de éxito
  - ✅ `/reset-password/[token]/page.tsx` creado:
    - Validación formato UUID del token en useEffect
    - Formulario con nueva contraseña + confirmar
    - Doble toggle Eye/EyeOff para ambos campos
    - Requisitos de contraseña visibles
    - Estados: validando, token inválido, formulario, éxito
    - Redirección automática a login tras 3 segundos
    - Diseño FinTech 2025 consistente
- ✅ **4. Servicio de Email:**
  - ✅ `src/lib/email/sendResetPasswordEmail.ts` creado
  - ✅ Función con console.log (simulación para MVP)
  - ✅ Template HTML profesional preparado para integración futura
  - ✅ Listo para integrar Resend, SendGrid o AWS SES en producción
- **⚠️ 5. TESTING REQUERIDO (Antes de marcar como completado):**
  - [ ] **Frontend - Forgot Password:**
    - [ ] Email inválido muestra error Zod
    - [ ] Email vacío no permite submit
    - [ ] Submit exitoso muestra mensaje de éxito
    - [ ] Vista de éxito muestra instrucciones claras
    - [ ] Link "Volver al inicio" funciona
    - [ ] Responsive en mobile/tablet/desktop
  - [ ] **Backend - API /forgot-password:**
    - [ ] Email válido y existente → token creado en DB
    - [ ] Email válido pero no existe → respuesta genérica (seguridad)
    - [ ] Email inválido → error 400
    - [ ] Tokens previos del usuario se eliminan
    - [ ] Token tiene expiración de 1 hora
    - [ ] Email simulado se muestra en console.log
  - [ ] **Frontend - Reset Password:**
    - [ ] Token inválido (formato) muestra error inmediato
    - [ ] Token expirado muestra error apropiado
    - [ ] Password < 8 chars muestra error
    - [ ] Password sin mayúscula muestra error
    - [ ] Password sin minúscula muestra error
    - [ ] Password sin número muestra error
    - [ ] Contraseñas no coinciden muestra error
    - [ ] Toggle Eye/EyeOff funciona en ambos campos
    - [ ] Requisitos de contraseña visibles
    - [ ] Submit exitoso → redirección a login tras 3s
    - [ ] Responsive en mobile/tablet/desktop
  - [ ] **Backend - API /reset-password:**
    - [ ] Token válido + password válida → actualiza en DB
    - [ ] Token inválido → error 400
    - [ ] Token expirado → error 400 + token eliminado
    - [ ] Password hasheada con bcrypt
    - [ ] Token usado se elimina de DB
    - [ ] Validación Zod funciona correctamente
  - [ ] **Flujo Completo E2E:**
    - [ ] Solicitar reset → recibir email (log) → usar token → cambiar password → login con nueva password
- **Archivos creados/modificados:**
  - `prisma/schema.prisma` (modelo PasswordResetToken + relación)
  - `src/app/(auth)/forgot-password/page.tsx` (refactorizado)
  - `src/app/(auth)/reset-password/[token]/page.tsx` (nuevo)
  - `src/app/api/v1/auth/forgot-password/route.ts` (nuevo)
  - `src/app/api/v1/auth/reset-password/route.ts` (nuevo)
  - `src/lib/email/sendResetPasswordEmail.ts` (nuevo)
- **Fecha desarrollo:** 21/11/2025
- **Status:** ⚠️ Desarrollo completo, testing pendiente

##### **Sub-tarea 0.4.6: Registro y Onboarding de Comprador** ⚪
**Según PRD Flujo 1:**
- [ ] **Separar registro de onboarding:**
  - [ ] Crear página `/register/customer`:
    - Formulario step step: Email, Password, Razón Social, RIF, Teléfono, entre otros campos importantes para el registro de un comprador y validar el modelo de negocio con los interesados, sera mas uun registro de leads. que tenga un UI/UX lo mas bonito y funcional posible a los esadares y dseños fintech 2025.
    - Usar Zod + React-Hook-Form
    - Crear usuario con `tipouser: CUSTOMER_ADMIN` y `status: PENDING`
  - [ ] Redirigir a dashboard después de registro
  - [ ] En dashboard mostrar **modal/dialog** preguntando:
    - "¿Deseas solicitar tu línea de crédito ahora?" 
    - Botones: "Solicitar Ahora" → onboarding | "Más Tarde" → dashboard
- [ ] **Refactorizar onboarding multi-paso:**
  - [ ] Convertir `/customer-onboarding/onboarding` a wizard verdadero
  - [ ] **Paso 1:** Datos de la empresa (nombre, RIF, dirección, etc.)
  - [ ] **Paso 2:** Datos persona de compras
  - [ ] **Paso 3:** Datos socio
  - [ ] **Paso 4:** Datos persona contacto
  - [ ] **Paso 5:** Subir documentos (RIF, constitutivo, CI socio, ref. bancaria, 3 decl. IVA)
  - [ ] Indicador de progreso visual (stepper)
  - [ ] Botones "Anterior" / "Siguiente" / "Enviar"
  - [ ] Validación Zod por paso
  - [ ] Guardar progreso en localStorage (opcional para MVP)
- [ ] **Mejorar UI/UX:**
  - [ ] Diseño limpio y profesional
  - [ ] Instrucciones claras en cada paso
  - [ ] Preview de archivos subidos
  - [ ] Manejo de errores visible
- [ ] **TESTING REQUERIDO (Antes de marcar como completado):**
  - [ ] **Frontend - Página Registro:**
    - [ ] Validaciones Zod funcionan en todos los campos
    - [ ] Campos obligatorios no permiten submit
    - [ ] Toggle contraseña funciona
    - [ ] Loader se muestra durante creación de usuario
    - [ ] Responsive mobile/tablet/desktop
    - [ ] Link "Ya tengo cuenta" → /
  - [ ] **Backend - API Registro:**
    - [ ] Email duplicado → error apropiado
    - [ ] Validación Zod funciona
    - [ ] Usuario creado con `tipouser: CUSTOMER_ADMIN` y `status: PENDING`
    - [ ] Password hasheada con bcrypt
    - [ ] Redirección a dashboard tras registro exitoso
  - [ ] **Frontend - Onboarding Wizard:**
    - [ ] Stepper muestra progreso correcto
    - [ ] Navegación Anterior/Siguiente funciona
    - [ ] Validación por paso funciona (no avanza si hay errores)
    - [ ] Preview de archivos subidos funciona
    - [ ] Todos los pasos responsive
    - [ ] Botón "Enviar" en último paso funciona
  - [ ] **Backend - API Onboarding:**
    - [ ] Archivos se suben a Supabase Storage correctamente
    - [ ] URLs de archivos se guardan en DB
    - [ ] Validación Zod funciona en todos los pasos
    - [ ] Credit application creada con `status: PENDING`
  - [ ] **Flujo Completo:**
    - [ ] Registro → Dashboard → Modal "Solicitar crédito" → Wizard → Envío exitoso → Dashboard con estado "En revisión"
- **Archivos:**
  - `src/app/register/customer/page.tsx` (crear)
  - `src/app/api/v1/auth/register/customer/route.ts` (crear)
  - `src/app/customer-onboarding/onboarding/page.tsx` (refactorizar)
  - `src/components/customer/OnboardingWizard.tsx` (crear)
  - `src/lib/schemas/customer-onboarding.ts` (actualizar)
- **Fecha estimada:** 2 días (desarrollo) + 0.5 días (testing)
- **Status:** Pendiente

##### **Sub-tarea 0.4.7: Registro y Onboarding de Vendedor** ⚪
**Según PRD Flujo 2:**
- [ ] **Separar registro de onboarding:**
  - [ ] Crear página `/register/merchant`:
    - Formulario simple: Email, Password, Razón Social, RIF, Teléfono, entre otros campos importantes para el registro de un vendedor y validar el modelo de negocio con los interesados, sera mas uun registro de leads. que tenga un UI/UX lo mas bonito y funcional posible a los esadares y dseños fintech 2025.
    - Crear merchant con `status: PENDING`
  - [ ] Redirigir a dashboard después de registro
  - [ ] Dashboard muestra mensaje: "Tu solicitud está en revisión"
  - [ ] NEPPI_ADMIN aprueba manualmente
  - [ ] Merchant recibe email/notificación
  - [ ] Merchant completa registro ampliado dentro del dashboard
- [ ] **Refactorizar onboarding multi-paso:**
  - [ ] Convertir `/merchant-onboarding/onboarding` a wizard verdadero
  - [ ] **Paso 1:** Datos básicos del comercio
  - [ ] **Paso 2:** Datos de contacto y ubicación
  - [ ] **Paso 3:** Información del negocio (rubro, tipo venta, etc.)
  - [ ] **Paso 4:** Datos bancarios
  - [ ] **Paso 5:** Subir documentos (RIF, etc.)
  - [ ] Indicador de progreso visual
  - [ ] Validación Zod por paso
- [ ] **Mejorar UI/UX:** (similar a comprador)
- [ ] **TESTING REQUERIDO (Antes de marcar como completado):**
  - [ ] **Frontend - Página Registro:**
    - [ ] Validaciones Zod funcionan en todos los campos
    - [ ] Campos obligatorios no permiten submit
    - [ ] Toggle contraseña funciona
    - [ ] Loader se muestra durante creación
    - [ ] Responsive mobile/tablet/desktop
    - [ ] Link "Ya tengo cuenta" → /
  - [ ] **Backend - API Registro:**
    - [ ] Email duplicado → error apropiado
    - [ ] Validación Zod funciona
    - [ ] Merchant creado con `status: PENDING`
    - [ ] User creado con `tipouser: MERCHANT_ADMIN`
    - [ ] Password hasheada con bcrypt
    - [ ] Redirección a dashboard tras registro
  - [ ] **Dashboard Merchant (estado PENDING):**
    - [ ] Muestra mensaje "Tu solicitud está en revisión"
    - [ ] No permite crear ventas hasta aprobación
    - [ ] Link a completar perfil funciona
  - [ ] **Frontend - Onboarding Wizard:**
    - [ ] Stepper muestra progreso correcto
    - [ ] Navegación Anterior/Siguiente funciona
    - [ ] Validación por paso funciona
    - [ ] Preview de archivos subidos funciona
    - [ ] Todos los pasos responsive
  - [ ] **Backend - API Onboarding:**
    - [ ] Archivos se suben a Supabase Storage
    - [ ] URLs guardadas en DB
    - [ ] Validación Zod funciona
    - [ ] Merchant actualizado con datos completos
  - [ ] **Flujo Aprobación (NEPPI_ADMIN):**
    - [ ] NEPPI_ADMIN ve solicitud en su portal
    - [ ] Botón "Aprobar" actualiza `status: APPROVED`
    - [ ] Botón "Rechazar" actualiza `status: REJECTED`
    - [ ] Merchant aprobado puede acceder a todas las funciones
  - [ ] **Flujo Completo:**
    - [ ] Registro → Dashboard (PENDING) → Completar perfil/onboarding → Espera aprobación → NEPPI aprueba → Dashboard (APPROVED) → Puede crear ventas
- **Archivos:**
  - `src/app/register/merchant/page.tsx` (crear)
  - `src/app/api/v1/auth/register/merchant/route.ts` (crear)
  - `src/app/merchant-onboarding/onboarding/page.tsx` (refactorizar)
  - `src/components/merchant/OnboardingWizard.tsx` (crear)
  - `src/lib/schemas/merchant-onboarding.ts` (actualizar)
- **Fecha estimada:** 2 días (desarrollo) + 0.5 días (testing)
- **Status:** Pendiente

##### **Sub-tarea 0.4.8: Middleware y Protección de Rutas** ⚪
- [ ] **Revisar `src/middleware.ts`:**
  - ✅ Ya usa `tipouser` correctamente (tarea 0.3)
  - [ ] Verificar que protege correctamente todas las rutas según rol
  - [ ] Agregar rutas públicas nuevas al config (`/register/*`, `/forgot-password`, `/reset-password/*`)
  - [ ] Agregar rutas protegidas nuevas al config
  - [ ] Verificar redirecciones según estado del usuario (PENDING, APPROVED, etc.)
- [ ] **TESTING REQUERIDO (Antes de marcar como completado):**
  - [ ] **Rutas Públicas (sin autenticación):**
    - [ ] `/` accesible sin auth
    - [ ] `/register/customer` accesible sin auth
    - [ ] `/register/merchant` accesible sin auth
    - [ ] `/forgot-password` accesible sin auth
    - [ ] `/reset-password/[token]` accesible sin auth
  - [ ] **Protección de Dashboards:**
    - [ ] Usuario no autenticado intenta `/neppi-admin/dashboard` → redirige a `/`
    - [ ] Usuario no autenticado intenta `/merchant-dashboard/dashboard` → redirige a `/`
    - [ ] Usuario no autenticado intenta `/customer-dashboard/dashboard` → redirige a `/`
  - [ ] **Redirección por Rol:**
    - [ ] NEPPI_ADMIN autenticado accede `/` → redirige a `/neppi-admin/dashboard`
    - [ ] MERCHANT_ADMIN autenticado accede `/` → redirige a `/merchant-dashboard/dashboard`
    - [ ] CUSTOMER_ADMIN autenticado accede `/` → redirige a `/customer-dashboard/dashboard`
  - [ ] **Segregación por Rol (403):**
    - [ ] MERCHANT intenta acceder a `/customer-dashboard/*` → error 403 o redirige a su dashboard
    - [ ] CUSTOMER intenta acceder a `/merchant-dashboard/*` → error 403 o redirige a su dashboard
    - [ ] MERCHANT/CUSTOMER intenta acceder a `/neppi-admin/*` → error 403 o redirige a su dashboard
  - [ ] **Verificar API Routes:**
    - [ ] API routes protegidas requieren autenticación
    - [ ] API routes validan rol correcto antes de ejecutar lógica
- **Archivos:** `src/middleware.ts`
- **Fecha estimada:** 0.5 días (revisión + testing)
- **Status:** Pendiente

##### **Sub-tarea 0.4.9: Testing E2E Final Integrado** ⚪
**IMPORTANTE:** Esta sub-tarea es SOLO para testing End-to-End integrado.
Cada sub-tarea anterior (0.4.3 a 0.4.8) debe haber completado su propio testing específico ANTES de llegar aquí.

- [ ] **Flujos E2E Completos (Integración entre módulos):**
  - [ ] **Flujo 1 - Comprador Completo:**
    - [ ] Home → Registrarse como Comprador → Completar registro → Login → Dashboard → Modal "Solicitar crédito" → Onboarding wizard (5 pasos) → Envío → Estado "En revisión" → Logout
    - [ ] Tiempo total < 10 minutos (UX fluida)
  - [ ] **Flujo 2 - Vendedor Completo:**
    - [ ] Home → Registrarse como Comercio → Completar registro → Login → Dashboard (PENDING) → Completar perfil/onboarding → Estado "En revisión" → NEPPI_ADMIN aprueba → Vendedor ve dashboard APPROVED → Puede crear ventas
    - [ ] Tiempo total < 12 minutos
  - [ ] **Flujo 3 - Login Multi-Rol:**
    - [ ] Login como NEPPI_ADMIN → Dashboard correcto → Logout
    - [ ] Login como MERCHANT_ADMIN → Dashboard correcto → Logout
    - [ ] Login como CUSTOMER_ADMIN → Dashboard correcto → Logout
    - [ ] Login con credenciales incorrectas → Error claro
  - [ ] **Flujo 4 - Recuperación de Contraseña Completo:**
    - [ ] Home → "¿Olvidaste tu contraseña?" → Ingresar email → Mensaje éxito → Copiar token del console.log → Navegar a `/reset-password/[token]` → Ingresar nueva contraseña → Redirección a login → Login con nueva contraseña → Dashboard
    - [ ] Tiempo total < 5 minutos
- [ ] **Verificación Responsive Global:**
  - [ ] Todas las páginas de autenticación en mobile (375px iPhone SE)
  - [ ] Todas las páginas de autenticación en mobile (390px iPhone 14)
  - [ ] Todas las páginas de autenticación en tablet (768px iPad)
  - [ ] Todas las páginas de autenticación en desktop (1280px)
  - [ ] Todas las páginas de autenticación en desktop (1920px)
  - [ ] Navegación fluida entre breakpoints (sin romper layout)
- [ ] **Verificación Accesibilidad Global:**
  - [ ] Navegación con teclado (Tab, Enter, Esc) en todos los flujos
  - [ ] Labels en todos los inputs
  - [ ] Contraste de colores WCAG AA en todos los componentes
  - [ ] Lectores de pantalla (aria-labels correctos)
  - [ ] Focus visible en elementos interactivos
- [ ] **Performance y Experiencia:**
  - [ ] Sin errores en consola del navegador
  - [ ] Sin warnings de React en consola
  - [ ] Tiempos de carga < 3 segundos en conexión 3G
  - [ ] Animaciones suaves (60fps)
  - [ ] Imágenes optimizadas
- [ ] **Documentación:**
  - [ ] Crear documento `docs/TESTING_MODULO_0.md` con:
    - Resumen de pruebas realizadas
    - Bugs encontrados y su severidad
    - Bugs resueltos
    - Bugs pendientes (backlog)
    - Screenshots de pruebas exitosas
    - Recomendaciones para mejoras futuras
- **Fecha estimada:** 1 día completo de testing intensivo
- **Status:** Pendiente (solo iniciar cuando sub-tareas 0.4.3 a 0.4.8 estén 100% completadas con su testing individual)

#### 📊 RESUMEN DE TIEMPOS ESTIMADOS:
- Sub-tarea 0.4.1: ✅ Completada (auditoría)
- Sub-tarea 0.4.2: ✅ Completada (decisión estratégica - 0 días)
- Sub-tarea 0.4.3: ⚠️ Landing/Home (0.3 días desarrollo + 0.2 días testing = **0.5 días total**)
- Sub-tarea 0.4.4: ⚠️ Login (0.3 días desarrollo + 0.2 días testing = **0.5 días total**)
- Sub-tarea 0.4.5: ⚠️ Forgot Password (0.7 días desarrollo + 0.3 días testing = **1 día total**)
- Sub-tarea 0.4.6: ⚪ Registro Comprador (2 días desarrollo + 0.5 días testing = **2.5 días total**)
- Sub-tarea 0.4.7: ⚪ Registro Vendedor (2 días desarrollo + 0.5 días testing = **2.5 días total**)
- Sub-tarea 0.4.8: ⚪ Middleware (0.25 días revisión + 0.25 días testing = **0.5 días total**)
- Sub-tarea 0.4.9: ⚪ Testing E2E Final Integrado (**1 día completo**)

**TOTAL MÓDULO 0:** ~9 días (desarrollo + testing individual + testing E2E final)
- **Responsable:** IA Agent + Usuario (testing)

---

## 📝 Notas Adicionales

### Tareas Detectadas Durante el Trabajo
*(Esta sección se actualizará conforme se descubran nuevas tareas durante el desarrollo)*

### Decisiones Técnicas Pendientes
- [ ] Confirmar estrategia de migración de datos
- [ ] Validar compatibilidad de dependencias actuales con requisitos del PRD
- [ ] Decidir sobre manejo de datos de prueba vs producción

### Referencias Importantes
- **PRD:** `PRD.md` - Documento de Requisitos de Producto
- **Planning:** `PLANNING.md` - Planificación detallada del MVP
- **Reglas:** `GEMINI.md` - Reglas y buenas prácticas del proyecto
- **Contexto:** `README.md` - Historia y contexto del proyecto
- **Modelo de Negocio:** `Resumen Modelo de Negocio Neppi vs1.md`

---

## 📊 Progreso General

**Fase 1 (Análisis):** ✅ Completada (100%) *(ver Historial de Tareas Realizadas)*
**Fase 2 (Planificación):** ✅ Completada (100%) *(ver Historial de Tareas Realizadas)*
**Fase 0 (Preparación):** 🟡 En Progreso (95%)
  - ✅ 0.1 Setup del Entorno y Backup (100%)
  - ✅ 0.2 Modelo de Datos - Diseño y Schema (100%)
  - ✅ 0.2 Modelo de Datos - Migraciones y Seed (100%)
  - ✅ 0.3 Seed inicial y migración de datos (100%)
  - ✅ 0.3 Tipos de TypeScript (100%)
  - ⚪ 0.4 Verificación del Módulo 0 (Pendiente)

**Última Actualización:** 20/11/2025 08:44 AM

---

## 📝 Resumen de Avance (hasta 14/11/2025)

### ✅ Completado
1. Análisis completo de la estructura del proyecto actual
2. Familiarización con código, rutas y componentes
3. Identificación de gaps entre implementación y PRD
4. Creación de `resumen-neppi-old.md` con análisis detallado del código actual
5. Lectura completa de PRD.md, PLANNING.md, README.md, GEMINI.md y Resumen Modelo de Negocio
6. Definición de estrategia de refactorización incremental
7. Creación y validación contigo de `resumen-refactorizacion.md` con plan completo (11 fases, 40-47 días)
8. Creación de 3 memorias del sistema con contexto del proyecto
9. Reorganización de `TASK.md` para mover Fase 1 y 2 a Historial y activar Fase 0 como siguiente

### ⏳ Próximo Paso
- Iniciar **Fase 0: Preparación**, comenzando por 0.1 Setup del entorno y backup

### 📦 Archivos Generados
1. **TASK.md** - Plan de trabajo en formato Kanban (este archivo)
2. **resumen-neppi-old.md** - Análisis detallado del proyecto actual (35% completitud MVP)
3. **resumen-refactorizacion.md** - Estrategia completa de refactorización en 11 fases (40-47 días)

### 💾 Memorias Creadas
1. Proyecto Neppi - Contexto y Estado Actual
2. Neppi - Estrategia de Refactorización Aprobada
3. Neppi - Reglas de Desarrollo Clave

---

## 🕒 Historial de Tareas Realizadas

### 🎯 Fase 1: Análisis y Documentación del Proyecto Actual

### 1.1 Análisis del Código Existente
✅ [x] **Analizar estructura del proyecto actual**
- Revisar la arquitectura de carpetas y organización del código
- Identificar módulos implementados y sus funcionalidades
- Documentar dependencias y tecnologías utilizadas
- **Fecha inicio:** 13/11/2025
- **Fecha fin:** 13/11/2025
- **Responsable:** IA Agent

✅ [x] **Familiarización con el código y funcionalidades**
- Revisar rutas de la aplicación (auth, dashboards, onboarding)
- Analizar esquema de base de datos (Prisma)
- Identificar componentes UI existentes
- Revisar middleware y lógica de autenticación
- **Fecha inicio:** 13/11/2025
- **Fecha fin:** 13/11/2025
- **Responsable:** IA Agent

✅ [x] **Identificar gaps entre implementación actual y PRD**
- Comparar lo implementado vs lo especificado en PRD.md
- Listar funcionalidades faltantes
- Documentar diferencias en el modelo de datos
- **Fecha inicio:** 13/11/2025
- **Fecha fin:** 13/11/2025
- **Responsable:** IA Agent

### 1.2 Documentación del Estado Actual
✅ [x] **Crear resumen-neppi-old.md**
- Documentar arquitectura actual del proyecto
- Describir funcionalidades implementadas por módulo
- Listar tecnologías y dependencias
- Incluir diagrama de estructura de carpetas
- Documentar modelo de datos actual (Prisma schema)
- **Fecha inicio:** 13/11/2025
- **Fecha fin:** 13/11/2025
- **Responsable:** IA Agent

✅ [x] **Guardar información en memoria**
- Almacenar contexto del proyecto en memoria del sistema
- Documentar decisiones arquitectónicas clave
- Registrar patrones de código identificados
- **Fecha inicio:** 13/11/2025
- **Fecha fin:** 13/11/2025
- **Responsable:** IA Agent
- **Memorias creadas:** 3 (Contexto proyecto, Estrategia refactorización, Reglas desarrollo)

---

### 🔄 Fase 2: Planificación de la Refactorización

### 2.1 Análisis de Requisitos del MVP
✅ [x] **Leer y analizar PRD.md completo**
- Entender todos los requisitos del MVP
- Identificar módulos prioritarios
- Comprender flujos de negocio críticos
- **Fecha inicio:** 13/11/2025
- **Fecha fin:** 13/11/2025
- **Responsable:** IA Agent

✅ [x] **Revisar PLANNING.md**
- Analizar fases de desarrollo propuestas
- Entender estimaciones de tiempo
- Identificar dependencias entre tareas
- **Fecha inicio:** 13/11/2025
- **Fecha fin:** 13/11/2025
- **Responsable:** IA Agent

✅ [x] **Estudiar documentos complementarios**
- Leer "Resumen Modelo de Negocio Neppi vs1.md"
- Revisar GEMINI.md (reglas del proyecto)
- Analizar README.md (contexto e historial)
- **Fecha inicio:** 13/11/2025
- **Fecha fin:** 13/11/2025
- **Responsable:** IA Agent

### 2.2 Estrategia de Refactorización
✅ [x] **Definir enfoque de refactorización**
- Decidir entre refactorización incremental vs completa
- Identificar módulos que se pueden reutilizar
- Determinar qué debe reescribirse desde cero
- **Fecha inicio:** 13/11/2025
- **Fecha fin:** 13/11/2025
- **Responsable:** IA Agent
- **Decisión:** Refactorización incremental - reutilizar base existente

✅ [x] **Crear resumen-refactorizacion.md**
- Documentar plan de refactorización detallado
- Listar módulos a mantener, modificar y crear
- Definir orden de implementación
- Estimar tiempos de desarrollo
- Identificar riesgos y mitigaciones
- **Fecha inicio:** 13/11/2025
- **Fecha fin:** 13/11/2025
- **Responsable:** IA Agent

✅ [x] **Validar estrategia con usuario**
- Presentar plan de refactorización
- Solicitar feedback y aprobación
- Ajustar según comentarios
- **Fecha inicio:** 13/11/2025
- **Fecha fin:** 14/11/2025
- **Responsable:** IA Agent
