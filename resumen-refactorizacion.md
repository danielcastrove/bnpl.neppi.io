# 🔄 Estrategia de Refactorización - Neppi MVP

**Fecha:** 13 de Noviembre, 2025  
**Versión Objetivo:** MVP v1.0 (según PRD.md)  
**Enfoque:** Refactorización Incremental con Desarrollo Complementario

---
✅ Resumen del Análisis y Planificación (Completados)
He completado exitosamente el análisis del proyecto Neppi - Buy Now Pay Later B2B y la planificación de la refactorización. Aquí está el resumen:

📋 Archivos Creados
1. TASK.md - Plan de Trabajo
Plan estructurado en formato Kanban con 3 fases iniciales:

Fase 1 (Análisis): ✅ Completada 100%
Fase 2 (Planificación): ✅ Completada 100%
Fase 3 (Preparación): Pendiente aprobación

2. resumen-neppi-old.md - Análisis del Proyecto Actual
Documento completo con:

Arquitectura y estructura del código actual
Stack tecnológico implementado
Modelo de datos (Prisma schema)
Módulos implementados y funcionalidades
Hallazgo clave: MVP actual ~35% completo

3. resumen-refactorizacion.md - Estrategia de Refactorización
Plan detallado con:

Enfoque: Refactorización incremental (reutilizar base existente)
11 fases de desarrollo
Cronograma: 40-47 días hábiles (~8-9 semanas)
Identificación de gaps críticos y prioridades

🔍 Hallazgos Principales
✅ Lo que Funciona (35%)
Autenticación completa con NextAuth.js
Onboarding básico de compradores y comercios
Dashboards con layouts responsive
Base sólida: Next.js, TypeScript, Prisma, Shadcn/ui

⚠️ Gaps Críticos (65% faltante)
Modelo de Datos: Solo 40% del requerido - faltan 9 tablas
Flujo 3 (Ventas): No implementado - CRÍTICO
Flujo 4 (Pagos): No implementado - CRÍTICO
Sistema de Multimoneda (USD/Bs): No implementado
Comisiones: No implementado
CRON Jobs: No implementados
Sistema de permisos granulares: No implementado
KPIs y gráficos: No implementados

🎯 Estrategia Propuesta
Enfoque: Refactorización Incremental
Reutilizar: Autenticación, onboarding básico, UI base (35%)
Completar: Modelo de datos completo según PRD
Implementar: Flujos de negocio críticos (ventas, pagos)
Agregar: CRON jobs, multimoneda, comisiones, RLS
Fases Críticas Priorizadas
Fase 0-1 (5-7 días): Completar modelo de datos + multimoneda
Fase 3-4 (8-10 días): Implementar Flujo 3 (Ventas) y Flujo 4 (Pagos) - CRÍTICO
Fase 5-7 (8-10 días): Cartera, mora, comisiones, CRON jobs
Fase 11 (3-4 días): Testing, RLS, deploy

💾 Información Guardada en Memoria
Creé 3 memorias del sistema con:

Contexto completo del proyecto
Estrategia de refactorización
Reglas de desarrollo críticas

📊 Próximos Pasos Recomendados
¿Deseas que proceda con alguna de estas acciones?

- Revisar y validar la estrategia en 
resumen-refactorizacion.md
- Comenzar Fase 0: Diseñar el schema completo de BD
- Ajustar prioridades si tienes preferencias específicas
- Discutir algún aspecto del análisis o la planificación
Los documentos están listos para revisión. ¿Qué te gustaría hacer primero?

## 📊 Análisis Comparativo

### ✅ Lo que Funciona y se Puede Reutilizar (35% completado)

#### 1. Infraestructura Base ✅
- **Next.js 15.3.5** con App Router configurado
- **TypeScript** con tipado estricto
- **Tailwind CSS** + Shadcn/ui
- **Prisma ORM** configurado con Supabase
- **NextAuth.js** funcionando
- **Estructura de carpetas** bien organizada

#### 2. Módulo de Autenticación ✅
- Login funcional con redirección por rol
- Middleware de protección de rutas
- Recuperación de contraseña (básica)
- Hashing de contraseñas
- Gestión de sesiones JWT

#### 3. Onboarding Básico ✅
- Formulario de onboarding de comprador (multi-paso)
- Formulario de onboarding de comercio
- Carga de documentos a Supabase Storage
- Servicio de scoring simulado
- Asignación de nivel de crédito

#### 4. Dashboards y Layouts ✅
- Layout reutilizable con menú lateral
- Dashboards básicos para los 3 roles principales
- Navegación responsive

### ⚠️ Lo que Necesita Modificación (40% del MVP)

#### 1. Modelo de Datos (Prioridad ALTA)
**Problema:** El schema actual es ~40% del requerido por el PRD

**Tablas Faltantes Críticas:**
- `level` - Configuración de niveles de crédito
- `parametros` - Tasa BCV y parámetros del sistema
- `commissions` - Configuración de comisiones
- `categories` - Categorización de negocios
- `sucursales` y `terminal` - Sucursales y cajas
- `modulo` - Módulos para permisos granulares

**Campos Faltantes en Tablas Existentes:**
- `User`: 20+ campos de onboarding detallado
- `Merchant`: campos de comisión, categoría, onboarding ampliado
- `Customer`: `level_id`, `credit_inicial`, campos de scoring, status
- `Purchase`: montos en USD/Bs, tasa BCV, monto financiado/no financiado
- `Installment`: `amount_bs`, estado "EN_CONCILIATION"

**Solución:**
1. Crear nueva migración con todas las tablas faltantes
2. Agregar campos a tablas existentes
3. Actualizar enums (agregar NEPPI_EXTRA, MERCHANT_EXTRA, CUSTOMER_EXTRA)
4. Implementar datos seed para `level`, `parametros`, `commissions`

#### 2. Sistema de Roles y Permisos (Prioridad ALTA)
**Problema:** Solo hay roles ADMIN, falta sistema de usuarios EXTRA con permisos granulares

**Solución:**
- Implementar tabla `modulo` con todos los módulos del sistema
- Crear tabla `roles` mejorada (user_id + modulo_id)
- Desarrollar UI de gestión de permisos para ADMIN
- Middleware para validar permisos por módulo

### ❌ Lo que Falta Implementar (65% del MVP)

#### 1. Módulo de Ventas (Flujo 3) - CRÍTICO
**Estado:** Solo existe modelo de datos básico

**Por Implementar:**
- UI "Nueva Venta" para comercios
- Búsqueda de clientes por RIF
- Cálculo automático de cuotas (inicial + 3 cuotas)
- Validación de crédito disponible
- Manejo de "monto no financiado"
- Sistema de confirmación (QR/Token/Clave de 6 dígitos)
- Actualización de `available_credit`
- Conversión USD/Bs automática

#### 2. Módulo de Pagos y Conciliación (Flujo 4) - CRÍTICO
**Estado:** No implementado

**Por Implementar:**
- UI "Gestionar Cuotas" para compradores
- Formulario de registro de pago (banco, ref, fecha, voucher)
- Subida de comprobantes a Supabase Storage
- Estado "EN_CONCILIATION"
- UI "Conciliar Pagos" para vendedores
- Aprobación/rechazo de pagos
- Actualización de `available_credit` al confirmar pago
- Registro en tabla `payments`

#### 3. Módulo de Cartera y Mora (PRD 1.4, 1.5) - CRÍTICO
**Estado:** No implementado

**Por Implementar:**
- Vista de todas las compras (NEPPI_ADMIN)
- Vista de ventas (MERCHANT_ADMIN)
- Vista de compras (CUSTOMER_ADMIN)
- Filtros avanzados
- Exportación a Excel/PDF
- Vista de cuotas vencidas
- Lógica de penalidad por mora ($5 USD)
- Bloqueo de línea de crédito en mora

#### 4. Módulo de Comisiones (PRD 1.6, 3.7) - ALTO
**Estado:** No implementado

**Por Implementar:**
- Cálculo automático de comisiones por venta
- Vista de comisiones por pagar (MERCHANT_ADMIN)
- Vista de comisiones por cobrar (NEPPI_ADMIN)
- Formulario de registro de pago de comisión
- Conciliación de pagos de comisiones
- Cierres diarios de ventas

#### 5. CRON Jobs (Fase 5) - ALTO
**Estado:** No implementado

**Por Implementar:**
- Job: Actualizar tasa BCV (scraping a bcv.org.ve)
- Job: Marcar cuotas como OVERDUE
- Job: Enviar notificaciones de vencimiento (5,3,1 días antes)
- Job: Calcular comisiones diarias
- Configurar en Vercel/Supabase

#### 6. Sistema de Multimoneda - ALTO
**Estado:** No implementado

**Por Implementar:**
- Guardar montos en USD y Bs en todas las transacciones
- Conversión automática usando `parametros.tasa_bcv`
- Mostrar ambas monedas en UI
- Configuración de días de crédito por rubro (15 días normal, 7 días alimentos)

#### 7. Dashboards con KPIs y Gráficos - MEDIO
**Estado:** Layouts básicos sin datos

**Por Implementar:**
- KPIs para NEPPI_ADMIN (TPV, usuarios, transacciones, cartera, mora)
- KPIs para MERCHANT_ADMIN (ventas mes, ventas hoy, ticket promedio, CxC, comisiones)
- KPIs para CUSTOMER_ADMIN (nivel, límite, disponible, usado, comprado mes)
- Gráficos con Recharts
- Actualización en tiempo real

#### 8. Módulos de Gestión Completos - MEDIO
**Estado:** No implementados

**Por Implementar:**
- CRUD de usuarios (PRD 1.7)
- CRUD de comercios ampliado (PRD 1.8)
- CRUD de compradores ampliado (PRD 1.9)
- CRUD de sucursales y cajas (PRD 3.9)
- Gestión de usuarios EXTRA (PRD 2.7, 3.8)
- Gestión de permisos (PRD 2.8, 3.10)

#### 9. Ecosistema y Búsqueda - BAJO
**Estado:** No implementado

**Por Implementar:**
- Vista "Ecosistema" con gamificación (PRD 2.5)
- Buscador de proveedores (PRD 2.6)
- Galería de comercios con filtros
- Ficha de comercio con contacto

#### 10. Sistema de Notificaciones - BAJO
**Estado:** No implementado

**Por Implementar:**
- Emails (Resend/Postmark)
- WhatsApp (API)
- SMS (opcional)
- Templates de notificaciones

---

## 🎯 Estrategia de Refactorización Propuesta

### Enfoque: **Refactorización Incremental**

**Razón:** La base actual es sólida (autenticación, onboarding básico, UI). Es más eficiente completar lo faltante que reescribir todo.

### Fases de Implementación

#### **FASE 0: Preparación (2-3 días)**
1. ✅ Crear backup y branch de refactorización
2. ✅ Actualizar dependencias
2. ✅ Actualizar TASK.md con plan detallado
3. ✅ Diseñar nuevo schema completo
4. ✅ Crear migración de BD
5. ✅ Seed de datos iniciales (levels, parametros, commissions)
6. ✅ Actualizar tipos de TypeScript
7. Verificar y consolidar el **Módulo 0 de Plataforma y Autenticación** según PRD:
   - Revisar **Landing/Home page** (marketing principal) y mensajes clave
   - Validar páginas de **login**, **registro comprador**, **registro comercio** y **olvidé contraseña**
   - Asegurar que todas usen Zod + React-Hook-Form y sigan la UX definida en PRD/PLANNING

#### **FASE 1: Completar Modelo de Datos y Multimoneda (3-4 días)**
**Prioridad:** CRÍTICA
**Objetivo:** Tener la BD completa según PRD

**Tareas:**
1. Crear tablas: `level`, `parametros`, `commissions`, `categories`, `sucursales`, `terminal`, `modulo`, mejorar `roles`
2. Agregar campos faltantes a `User`, `Merchant`, `Customer`, `Purchase`, `Installment`
3. Crear enums adicionales (NEPPI_EXTRA, MERCHANT_EXTRA, CUSTOMER_EXTRA, IN_CONCILIATION)
4. Seed de datos: 4 niveles, tasa BCV inicial, comisiones por categoría
5. Actualizar Prisma Client
6. Crear helpers de conversión USD/Bs

**Entregables:**
- Schema completo
- Migraciones aplicadas
- Seed funcional
- Tipos actualizados

#### **FASE 2: Sistema de Roles y Permisos (2-3 días)**
**Prioridad:** ALTA
**Objetivo:** Implementar usuarios EXTRA con permisos granulares

**Tareas:**
1. Poblar tabla `modulo` con todos los módulos del sistema
2. Crear API de gestión de permisos
3. UI de gestión de usuarios EXTRA (MERCHANT y CUSTOMER)
4. UI de asignación de permisos
5. Middleware de validación de permisos
6. Refactorizar redirecciones según rol y permisos
7. Mejorar ui/ux y form step step del onboarding comprador
8. Mejorar ui/ux y form step step del onboarding vendedor
9. Mejorar ui/ux del Dashboard, se prsentaran bosquejos
10. Modulo olvide coontraseña con envío dde correo para validar

**Entregables:**
- CRUD de usuarios EXTRA
- Sistema de permisos funcional
- Middleware actualizado
- UI mejorada para onboarding comprador y vendedor
- UI mejorada para dashboard

#### **FASE 3: Módulo de Ventas (Flujo 3) (4-5 días)**
**Prioridad:** CRÍTICA
**Objetivo:** Implementar ciclo completo de venta

**Tareas:**
1. UI "Nueva Venta" en dashboard de comercio
2. Búsqueda de clientes por RIF con autocomplete
3. API de validación de crédito disponible
4. Cálculo de inicial, cuotas, no financiado
5. Conversión USD/Bs automática
6. Sistema de confirmación (QR/Token/Clave)
7. Creación de Purchase e Installments
8. Actualización de available_credit
9. Testing del flujo completo

**Entregables:**
- Formulario "Nueva Venta" funcional
- API `/api/v1/purchases/create`
- Sistema de confirmación
- Tests unitarios

#### **FASE 4: Módulo de Pagos y Conciliación (Flujo 4) (4-5 días)**
**Prioridad:** CRÍTICA
**Objetivo:** Implementar ciclo completo de pago

**Tareas:**
1. UI "Gestionar Cuotas" para compradores
2. Formulario de pago con subida de voucher
3. API de registro de pago
4. Estado EN_CONCILIATION
5. UI "Conciliar Pagos" para vendedores
6. Visualización de vouchers
7. Aprobación/rechazo de pagos
8. Actualización de available_credit
9. Registro en tabla payments
10. Testing del flujo completo

**Entregables:**
- UI de pago de cuotas
- UI de conciliación
- API `/api/v1/payments/*`
- Tests unitarios

#### **FASE 5: Gestión de Cartera y Mora (3-4 días)**
**Prioridad:** ALTA
**Objetivo:** Visibilidad completa de la cartera

**Tareas:**
1. Vista de cartera para NEPPI_ADMIN
2. Vista de ventas para MERCHANT_ADMIN
3. Vista de compras para CUSTOMER_ADMIN
4. Filtros avanzados
5. Vista de cuotas vencidas
6. Lógica de penalidad por mora
7. Bloqueo de línea en mora
8. Exportación a Excel/PDF

**Entregables:**
- Vistas de cartera para todos los roles
- Lógica de mora implementada
- Exportación funcional

#### **FASE 6: Módulo de Comisiones (3 días)**
**Prioridad:** ALTA
**Objetivo:** Gestión completa de comisiones

**Tareas:**
1. Cálculo automático de comisiones
2. Vista para MERCHANT_ADMIN
3. Vista para NEPPI_ADMIN
4. Registro de pagos de comisiones
5. Conciliación de pagos
6. Cierres diarios

**Entregables:**
- Sistema de comisiones funcional
- UIs de gestión
- API de comisiones

#### **FASE 7: CRON Jobs y Automatizaciones (2-3 días)**
**Prioridad:** ALTA
**Objetivo:** Automatizar procesos clave

**Tareas:**
1. CRON: Actualizar tasa BCV
2. CRON: Marcar cuotas vencidas
3. CRON: Enviar notificaciones
4. CRON: Calcular comisiones
5. Configurar en Vercel
6. Logging y monitoreo

**Entregables:**
- 4 CRON jobs funcionales
- Configuración de Vercel
- Sistema de logging

#### **FASE 8: Dashboards con KPIs (3-4 días)**
**Prioridad:** MEDIA
**Objetivo:** Enriquecer dashboards con datos reales

**Tareas:**
1. KPIs para NEPPI_ADMIN
2. KPIs para MERCHANT_ADMIN
3. KPIs para CUSTOMER_ADMIN
4. Gráficos con Recharts
5. Actualización en tiempo real (SWR)

**Entregables:**
- Dashboards completos
- Gráficos funcionales

#### **FASE 9: Módulos de Gestión y Configuración (4-5 días)**
**Prioridad:** MEDIA
**Objetivo:** CRUDs completos

**Tareas:**
1. CRUD usuarios (NEPPI_ADMIN)
2. CRUD comercios ampliado
3. CRUD compradores ampliado
4. CRUD sucursales y cajas
5. Onboarding ampliado (formularios completos)
6. Configuración de perfil
7. Gestión de niveles y parámetros

**Entregables:**
- Todos los CRUDs funcionales
- Onboarding completo

#### **FASE 10: Features Complementarios (3-4 días)**
**Prioridad:** BAJA
**Objetivo:** Completar MVP

**Tareas:**
1. Ecosistema y gamificación
2. Buscador de proveedores
3. Sistema de notificaciones:
    - Emails (obligatorio, según PRD: recordatorios de cuotas y eventos clave)
    - Dejar hooks preparados para WhatsApp/SMS (según alcance del MVP) sin bloquear el release
4. PWA final (manifest.json, service worker, comportamiento offline básico)
5. Enfoque **API-first**:
    - Revisar que los endpoints clave estén versionados bajo `/api/v1/...`
    - Definir y documentar un esquema mínimo de **autenticación por API Key** para consumo futuro (sin necesidad de UI avanzada en MVP)
    - Documentar contratos de API para los módulos principales (auth, onboarding, purchases, installments, payments)
6. Testing E2E de los 4 flujos principales (onboarding comprador, onboarding comercio, venta, pago/conciliación)

**Entregables:**
- MVP completo según PRD

#### **FASE 11: Testing, Seguridad y Deploy (3-4 días)**
**Prioridad:** CRÍTICA
**Objetivo:** Preparar para producción

**Tareas:**
1. Implementar RLS en Supabase
2. Auditoría de seguridad
3. Tests E2E completos
4. Optimización de performance
5. Documentación final
6. Deploy a producción
7. Monitoreo

**Entregables:**
- App en producción
- Documentación completa
- Cobertura de tests >80%

---

## 📅 Cronograma Estimado

| Fase | Duración | Días Acumulados |
|------|----------|-----------------|
| Fase 0: Preparación | 2-3 días | 3 |
| Fase 1: Modelo de Datos | 3-4 días | 7 |
| Fase 2: Roles y Permisos | 2-3 días | 10 |
| Fase 3: Ventas (Flujo 3) | 4-5 días | 15 |
| Fase 4: Pagos (Flujo 4) | 4-5 días | 20 |
| Fase 5: Cartera y Mora | 3-4 días | 24 |
| Fase 6: Comisiones | 3 días | 27 |
| Fase 7: CRON Jobs | 2-3 días | 30 |
| Fase 8: Dashboards KPIs | 3-4 días | 34 |
| Fase 9: CRUDs | 4-5 días | 39 |
| Fase 10: Complementarios | 3-4 días | 43 |
| Fase 11: Testing y Deploy | 3-4 días | 47 |

**Total: 40-47 días hábiles (~8-9 semanas)**

---

## ⚠️ Riesgos y Mitigaciones

### Riesgos Identificados

1. **Migración de Datos**
   - **Riesgo:** Pérdida de datos durante refactorización de BD
   - **Mitigación:** Backups antes de cada migración, scripts de migración versionados

2. **Complejidad del Sistema de Permisos**
   - **Riesgo:** Sistema de permisos granular difícil de implementar
   - **Mitigación:** Empezar simple, iterar, documentar bien

3. **Integraciones Externas (Scoring, BCV)**
   - **Riesgo:** APIs externas inestables
   - **Mitigación:** Implementar fallbacks, caching, manejo robusto de errores

4. **CRON Jobs en Vercel**
   - **Riesgo:** Limitaciones de CRON en Vercel
   - **Mitigación:** Considerar alternativas (Supabase Edge Functions)

5. **Alcance Expandido**
   - **Riesgo:** Nuevos requisitos durante desarrollo
   - **Mitigación:** Control estricto de scope, priorización clara

---

## ✅ Checklist de Validación MVP

### Flujos Críticos
- [ ] Flujo 1: Onboarding y aprobación de comprador completo
- [ ] Flujo 2: Onboarding y aprobación de comercio completo
- [ ] Flujo 3: Ciclo de compra/venta completo
- [ ] Flujo 4: Ciclo de pago y conciliación completo

### Funcionalidades Core
- [ ] Sistema de autenticación robusto
- [ ] Roles y permisos granulares
- [ ] Multimoneda (USD/Bs) funcional
- [ ] Sistema de niveles de crédito
- [ ] Cálculo automático de comisiones
- [ ] Gestión de mora y penalidades
- [ ] CRON jobs funcionando

### Seguridad
- [ ] RLS implementado en Supabase
- [ ] Multi-tenancy estricto
- [ ] Validaciones Zod en todos los endpoints
- [ ] Contraseñas hasheadas
- [ ] HTTPS en producción

### Testing
- [ ] Tests unitarios >70% cobertura
- [ ] Tests E2E de flujos críticos
- [ ] Pruebas manuales completas

### Documentación
- [ ] README actualizado
- [ ] Documentación de API
- [ ] Guía de deployment
- [ ] Guía de usuario

---

## 🎯 Próximos Pasos Inmediatos

1. **Validar esta estrategia con el usuario**
2. **Crear branch de refactorización**
3. **Iniciar Fase 0: Preparación**
4. **Diseñar schema completo de BD**
5. **Comenzar desarrollo incremental según fases**

---

**¿Proceder con esta estrategia?**
