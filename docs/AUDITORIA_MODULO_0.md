# 🔍 AUDITORÍA MÓDULO 0 - PLATAFORMA Y AUTENTICACIÓN

**Fecha:** 20/11/2025  
**Versión:** 1.0  
**Tarea:** 0.4 - Verificación del Módulo 0  
**Responsable:** IA Agent

---

## 📋 RESUMEN EJECUTIVO

Esta auditoría evalúa el estado actual del **Módulo 0 (Plataforma y Autenticación)** contra los requisitos definidos en el PRD y PLANNING. El objetivo es identificar brechas, problemas de UX/UI y áreas de mejora antes de proceder con la implementación.

### ✅ Hallazgos Positivos:
- ✅ **NextAuth integrado correctamente** con module augmentation completo (`tipouser`, `merchant_id`, `customer_id`)
- ✅ **Login usa Zod + React-Hook-Form** según estándar del proyecto
- ✅ **Middleware funcional** con redirección por roles
- ✅ **UI moderna** usando Shadcn/ui y TailwindCSS

### ⚠️ Brechas Críticas Identificadas:
- ❌ **Landing/Home no cumple con PRD** (debe ser página de marketing, actualmente es solo login)
- ❌ **No existen páginas de registro separadas** (`/register/customer`, `/register/merchant`)
- ❌ **Onboarding no es multi-paso** como especifica el PRD
- ❌ **"Olvidé mi contraseña" sin implementación backend**

---

## 📊 EVALUACIÓN DETALLADA POR COMPONENTE

### 0.1. Landing/Home Page

**Ruta:** `/` (`src/app/page.tsx`)

#### Requisito PRD:
> **0.1. Landing/Home Page:** Página de marketing principal.

#### Estado Actual:
La página raíz (`/`) actualmente muestra directamente el formulario de login con una sección de marketing lateral.

**Estructura:**
```
┌─────────────────────────────────────┐
│  MarketingSection  │  LoginForm     │
│  (sidebar purple)  │  (login card)  │
└─────────────────────────────────────┘
```

#### Problemas Identificados:
1. ⚠️ **No es una landing de marketing verdadera:**
   - No hay hero section
   - No hay CTAs (Call To Action) claros para registros
   - No hay secciones de beneficios/features/testimonios/pricing
   - No hay footer con links importantes

2. ✅ **Lo que funciona bien:**
   - Diseño limpio y profesional
   - Responsive (desktop y mobile)
   - MarketingSection tiene buen contenido de propuesta de valor

#### Decisión Requerida:
**BLOQUEANTE - Requiere decisión del arquitecto:**

**Opción A: Landing Verdadero**
```
/ → Landing de marketing (hero, features, CTAs, footer)
/login → Formulario de login
/register/merchant → Registro vendedor
/register/customer → Registro comprador
```
✅ **Pros:** Más profesional, mejor SEO, onboarding claro  
❌ **Contras:** Más tiempo desarrollo (~1 día extra), requiere copywriting

**Opción B: Login como Home (MVP Rápido)**
```
/ → LoginForm + MarketingSection mejorado
/register/merchant → Registro vendedor
/register/customer → Registro comprador
```
✅ **Pros:** Más rápido para MVP, menos rutas  
❌ **Contras:** No cumple literalmente con PRD

**Recomendación:** **Opción B para MVP**, con plan de migrar a Opción A en v1.1.

---

### 0.2. Registro de Comprador

**Ruta esperada:** `/register/customer`  
**Ruta actual:** No existe (solo `/customer-onboarding/onboarding`)

#### Requisito PRD (Flujo 1):
> 1. **Registro:** Un nuevo Comprador (CUSTOMER_ADMIN) se registra en la plataforma (email, contraseña, Razón Social, RIF, teléfono Whatsapp, teléfono empresa, etc).
> 2. **Onboarding:** Inicia sesión y en la versión inicial sale un modal dialog que le pregunta si desea solicitar la línea de compra o Ir al Dashboard...

#### Estado Actual:
- ❌ No existe `/register/customer`
- ⚠️ El onboarding actual (`/customer-onboarding/onboarding`) combina registro + onboarding en un solo flujo
- ⚠️ No hay modal dialog post-registro preguntando si desea solicitar línea

#### Problemas Identificados:
1. **Flujo no coincide con PRD:**
   - **PRD:** Registro → Login → Modal → Onboarding (opcional)
   - **Actual:** Onboarding completo de golpe

2. **Onboarding no es multi-paso:**
   - **Actual:** Un solo formulario largo
   - **Requerido:** Wizard de 5 pasos:
     - Paso 1: Datos de la empresa
     - Paso 2: Datos persona de compras
     - Paso 3: Datos socio
     - Paso 4: Datos persona contacto
     - Paso 5: Subir documentos (RIF, constitutivo, CI socio, ref. bancaria, 3 decl. IVA, doc. dirección)

3. **No usa estructura step-by-step:**
   - Falta indicador de progreso visual (stepper)
   - Falta navegación "Anterior/Siguiente"
   - Validación no es por paso

#### Plan de Corrección:
1. ✅ Crear `/register/customer` con formulario simple:
   - Email, password, razón social, RIF, teléfonos
   - Crear registro de `User` y `Customer` con status `PENDING`
   
2. ✅ Refactorizar `/customer-onboarding/onboarding` como wizard de 5 pasos:
   - Componente `OnboardingWizard` reutilizable
   - Stepper visual con indicador de progreso
   - Validación Zod por paso
   - Guardar progreso en localStorage (opcional)
   
3. ✅ Implementar modal en dashboard:
   - Detectar si `status_line_credit === 'PENDING'`
   - Mostrar dialog: "¿Deseas solicitar tu línea de crédito ahora?"
   - Botones: "Solicitar Ahora" / "Más Tarde"

---

### 0.3. Registro de Vendedor

**Ruta esperada:** `/register/merchant`  
**Ruta actual:** No existe (solo `/merchant-onboarding/onboarding`)

#### Requisito PRD (Flujo 2):
> 1. **Registro:** Un nuevo Vendedor (MERCHANT_ADMIN) se registra.
> 2. **Onboarding:** Completa un formulario multi-paso... En un principio el registro queda hasta aquí para que el administrador de Neppi obtenga leads. Luego se aprobarán y se mandara un link para registro ampliado...

#### Estado Actual:
Similar problema que con el registro de comprador.

#### Problemas Identificados:
1. ❌ No existe `/register/merchant` separado
2. ⚠️ Onboarding no es multi-paso
3. ❌ No hay flujo de aprobación → registro ampliado en 2 fases

#### Flujo Correcto Según PRD:
```
1. Registro Simple
   ↓ (crea merchant con status: PENDING)
2. Dashboard muestra: "Tu solicitud está en revisión"
   ↓
3. NEPPI_ADMIN aprueba manualmente
   ↓ (envía email/notificación)
4. Merchant recibe link para completar datos ampliados
   ↓
5. Onboarding Ampliado (dentro del dashboard)
   ↓
6. Merchant puede empezar a vender
```

#### Plan de Corrección:
1. ✅ Crear `/register/merchant` con formulario simple:
   - Email, password, razón social, RIF, teléfono, rubro
   - Crear registro de `User` y `Merchant` con status `PENDING`
   
2. ✅ Dashboard vendedor con mensaje condicional:
   - Si `status === 'PENDING'`: "Tu solicitud está en revisión"
   - Si `status === 'APPROVED'` y datos incompletos: "Completa tu perfil"
   
3. ✅ Refactorizar `/merchant-onboarding/onboarding` como wizard de 5 pasos:
   - Paso 1: Datos básicos del comercio
   - Paso 2: Datos de contacto y ubicación
   - Paso 3: Información del negocio (categorías, descripción)
   - Paso 4: Datos bancarios
   - Paso 5: Subir documentos (RIF, RIF agente retención si aplica)

---

### 0.4. Inicio de Sesión

**Ruta:** `/` (actualmente) o `/login` (recomendado)  
**Componente:** `src/components/auth/LoginForm.tsx`

#### Requisito PRD:
> **0.4. Inicio de Sesión:** Formulario de login (Email, Password).

#### Estado Actual:
✅ **Implementación sólida y funcional**

**Características actuales:**
- ✅ Usa Zod para validación de esquema
- ✅ Usa React-Hook-Form para manejo del formulario
- ✅ Integrado con NextAuth (`signIn("credentials")`)
- ✅ Manejo de errores del servidor
- ✅ Loading state durante autenticación
- ✅ Redirección automática según `tipouser`
- ✅ Links a "Olvidé mi contraseña" y registro
- ✅ UI moderna con Shadcn/ui

#### Áreas de Mejora (menores):
1. ⚠️ **Mensajes de error genéricos:**
   - Actual: "Email o contraseña incorrectos"
   - Mejorar: Diferenciar casos (usuario no existe, password incorrecto, cuenta inactiva)

2. ⚠️ **Copy/textos:**
   - Revisar tono de marca Neppi
   - Mejorar microcopy en botones y labels

3. ⚠️ **UX:**
   - Agregar "Mostrar/Ocultar contraseña"
   - Agregar "Recordarme" (opcional para MVP)
   - Mejorar feedback visual de errores

#### Plan de Mejora:
1. ✅ Mejorar manejo de errores con mensajes específicos
2. ✅ Ajustar copy según branding Neppi
3. ✅ Agregar toggle para mostrar/ocultar password
4. ✅ Testing exhaustivo con los 3 roles

---

### 0.5. Olvidé mi Contraseña

**Ruta:** `/forgot-password` (`src/app/(auth)/forgot-password/page.tsx`)

#### Requisito PRD:
> **0.5. Olvidé mi Contraseña:** Flujo estándar de reseteo de contraseña por email.

#### Estado Actual:
⚠️ **Implementación parcial - Solo frontend simulado**

**Lo que existe:**
- ✅ UI del formulario (email input)
- ✅ Componentes de Shadcn/ui
- ⚠️ Lógica simulada (timeout de 1.5s)
- ❌ No hay backend real
- ❌ No hay envío de emails
- ❌ No hay generación de tokens
- ❌ No hay página de reseteo

#### Problemas Identificados:
1. **Backend inexistente:**
   - No hay API route `/api/v1/auth/forgot-password`
   - No hay API route `/api/v1/auth/reset-password`
   - No hay tabla `password_reset_tokens` en schema

2. **No usa React-Hook-Form + Zod:**
   - Actual: `useState` manual
   - Debería: Consistencia con resto del proyecto

3. **Falta página de reseteo:**
   - No existe `/reset-password/[token]`
   - Usuario no puede completar el flujo

4. **No hay integración de email:**
   - No hay servicio de email configurado (NodeMailer, Resend, SendGrid, etc.)

#### Flujo Completo Requerido:
```
1. Usuario ingresa email en /forgot-password
   ↓
2. Backend genera token único + expiración (1 hora)
   ↓ (guarda en tabla password_reset_tokens)
3. Backend envía email con link:
   https://app.neppi.io/reset-password/{token}
   ↓
4. Usuario hace clic en link
   ↓
5. Página /reset-password/[token] valida token
   ↓
6. Si válido: Formulario para nueva contraseña
   ↓
7. Backend actualiza password + elimina token
   ↓
8. Redirect a /login con mensaje de éxito
```

#### Plan de Implementación:
1. ✅ Agregar tabla `password_reset_tokens` al schema:
```prisma
model PasswordResetToken {
  id         String   @id @default(uuid())
  user_id    String
  token      String   @unique
  expires_at DateTime
  created_at DateTime @default(now())
  user       User     @relation(fields: [user_id], references: [id], onDelete: Cascade)
  
  @@index([token])
}
```

2. ✅ Crear API routes:
   - `POST /api/v1/auth/forgot-password`
   - `POST /api/v1/auth/reset-password`
   
3. ✅ Configurar servicio de email (recomendado: Resend para MVP)

4. ✅ Crear página `/reset-password/[token]`

5. ✅ Refactorizar frontend a Zod + React-Hook-Form

6. ✅ Testing del flujo completo

---

### 0.6. Middleware de Roles (RBAC)

**Archivo:** `src/middleware.ts`

#### Requisito PRD:
> **0.6. Middleware de Roles (RBAC):** Middleware de Next.js que protege todas las rutas del dashboard (/app) basado en la sesión de NextAuth.js y el rol del usuario (tipouser). Redirige al dashboard correspondiente (Neppi, Merchant, Customer).

#### Estado Actual:
✅ **Implementación funcional**

**Características actuales:**
- ✅ Usa `getToken()` de NextAuth
- ✅ Lee `tipouser` del token (actualizado en tarea 0.3)
- ✅ Protege rutas según autenticación
- ✅ Redirige a dashboard correcto usando `getDashboardRoute()`

**Código actual (simplificado):**
```typescript
export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });
  const { pathname } = request.nextUrl;

  // Si está autenticado y visita /, redirige a su dashboard
  if (token && pathname === "/") {
    const dashboardUrl = getDashboardRoute(token.tipouser);
    return NextResponse.redirect(new URL(dashboardUrl, request.url));
  }

  // Proteger rutas privadas
  if (pathname.startsWith("/admin") || pathname.startsWith("/customer-dashboard") || pathname.startsWith("/merchant-dashboard")) {
    if (!token) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    // Verificar permisos según tipouser...
  }
}
```

#### Áreas de Mejora:
1. ⚠️ **Faltan rutas nuevas en config:**
   - Agregar `/register/customer`, `/register/merchant` a rutas públicas
   - Agregar `/reset-password/[token]` a rutas públicas
   
2. ⚠️ **Verificación de permisos granular:**
   - Verificar que MERCHANT no pueda acceder a rutas CUSTOMER y viceversa
   - Retornar 403 en lugar de redirigir
   
3. ⚠️ **Logging:**
   - Agregar logs de accesos denegados (para debugging)

#### Plan de Mejora:
1. ✅ Actualizar config de rutas públicas/privadas
2. ✅ Mejorar validación de permisos por rol
3. ✅ Agregar manejo de errores 403
4. ✅ Testing exhaustivo de protección de rutas

---

## 📈 ANÁLISIS DE UI/UX

### Diseño Visual
✅ **Consistencia de marca:**
- Color primario: Purple (#805AD5, #7C3AED)
- Tipografía: System font stack
- Componentes: Shadcn/ui (consistentes)
- Espaciado: Tailwind spacing scale

✅ **Responsive design:**
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Grid layout para login adapta bien

### Accesibilidad
⚠️ **Áreas de mejora:**
- [ ] Agregar `aria-labels` descriptivos
- [ ] Mejorar contraste de colores (verificar WCAG AA)
- [ ] Agregar focus visible en todos los inputs
- [ ] Testing con lectores de pantalla

### Experiencia de Usuario
✅ **Lo que funciona:**
- Formularios claros y simples
- Feedback visual de errores
- Loading states
- Navegación intuitiva

⚠️ **Lo que falta:**
- Onboarding multi-paso con progreso visual
- Mensajes de éxito después de acciones
- Tooltips/ayuda contextual en formularios complejos
- Confirmaciones antes de acciones destructivas

---

## 🚨 PROBLEMAS CRÍTICOS IDENTIFICADOS

### 🔴 Prioridad ALTA (Bloqueantes):
1. **No hay páginas de registro separadas**
   - Impacto: No se puede registrar sin completar todo el onboarding
   - Solución: Crear `/register/customer` y `/register/merchant`

2. **Onboarding no es multi-paso**
   - Impacto: UX pobre, no cumple PRD, alta tasa de abandono esperada
   - Solución: Refactorizar a wizards de 5 pasos

3. **"Olvidé contraseña" sin backend**
   - Impacto: Usuarios no pueden recuperar acceso
   - Solución: Implementar flujo completo con tokens + email

### 🟡 Prioridad MEDIA (Importantes pero no bloqueantes):
1. **Landing no es página de marketing**
   - Impacto: Menor para MVP, importante para producción
   - Solución: Mejorar MarketingSection o crear landing verdadero

2. **Mensajes de error genéricos en login**
   - Impacto: UX mejorable
   - Solución: Diferenciar tipos de errores

3. **Falta modal post-registro comprador**
   - Impacto: Flujo no coincide con PRD
   - Solución: Implementar dialog condicional en dashboard

### 🟢 Prioridad BAJA (Nice to have):
1. Toggle mostrar/ocultar password
2. Recordar sesión ("Recordarme")
3. Animaciones de transición
4. Dark mode

---

## 📝 RECOMENDACIONES ESTRATÉGICAS

### Para MVP (Alcance Mínimo):
1. ✅ **Opción B para Landing** (mejorar actual, no crear nuevo)
2. ✅ **Implementar páginas de registro** separadas
3. ✅ **Refactorizar onboarding** a multi-paso
4. ✅ **Completar "Olvidé contraseña"** con backend
5. ✅ **Testing exhaustivo** de todos los flujos

### Para Post-MVP (v1.1+):
1. Migrar a Landing verdadero (Opción A)
2. Onboarding con guardado de progreso persistente
3. Verificación de email en registro
4. 2FA (Two-Factor Authentication)
5. OAuth providers (Google, Microsoft)

---

## 📊 MÉTRICAS DE PROGRESO

### Completitud del Módulo 0:
- **Module Augmentation NextAuth:** ✅ 100%
- **Landing/Home:** ⚠️ 60% (funciona pero no cumple PRD completamente)
- **Login:** ✅ 90% (funcional, pequeñas mejoras pendientes)
- **Registro Comprador:** ❌ 30% (existe onboarding pero falta separación)
- **Registro Vendedor:** ❌ 30% (existe onboarding pero falta separación)
- **Forgot Password:** ⚠️ 40% (UI existe, falta backend completo)
- **Middleware RBAC:** ✅ 85% (funcional, pequeñas mejoras)

**COMPLETITUD GENERAL:** ~62%

---

## 🎯 PLAN DE ACCIÓN

### Fase 1: Decisiones Estratégicas (0 días)
- [ ] Decisión Landing: Opción A o B
- [ ] Confirmar alcance de MVP vs Nice-to-have

### Fase 2: Registros y Onboarding (4 días)
- [ ] Crear `/register/customer` (1 día)
- [ ] Crear `/register/merchant` (1 día)
- [ ] Refactorizar onboarding comprador (1 día)
- [ ] Refactorizar onboarding vendedor (1 día)

### Fase 3: Forgot Password (1 día)
- [ ] Schema + API routes + Email service (1 día)

### Fase 4: Mejoras y Testing (2.5 días)
- [ ] Mejorar Landing/Login (0.5 días)
- [ ] Middleware updates (0.5 días)
- [ ] Testing E2E completo (1.5 días)

**TOTAL ESTIMADO:** 7.5 días

---

## 📋 CHECKLIST FINAL ANTES DE CERRAR TAREA 0.4

### Funcionalidad:
- [ ] Landing/Home funcional y aprobada
- [ ] Login funciona para los 3 roles
- [ ] Registro comprador completo
- [ ] Registro vendedor completo
- [ ] Onboarding comprador multi-paso funcional
- [ ] Onboarding vendedor multi-paso funcional
- [ ] Forgot password flujo completo funcional
- [ ] Middleware protege rutas correctamente

### Calidad de Código:
- [ ] Todos los componentes usan Zod + React-Hook-Form
- [ ] No hay errores de TypeScript
- [ ] No hay warnings en consola
- [ ] Código comentado y documentado
- [ ] Validaciones en frontend y backend

### UX/UI:
- [ ] Diseño responsive (mobile, tablet, desktop)
- [ ] Loading states en todas las acciones async
- [ ] Mensajes de error claros y útiles
- [ ] Feedback visual de éxito
- [ ] Accesibilidad básica (labels, contraste, teclado)

### Testing:
- [ ] Flujo completo de registro comprador probado
- [ ] Flujo completo de registro vendedor probado
- [ ] Flujo de login probado con 3 roles
- [ ] Flujo de forgot password probado
- [ ] Middleware probado (acceso denegado, redirecciones)
- [ ] Responsive probado en dispositivos reales

### Documentación:
- [ ] README actualizado con nuevas rutas
- [ ] TASK.md actualizado
- [ ] Este documento de auditoría completado

---

**Fin del Documento de Auditoría**

**Próximo paso:** Esperar decisión del arquitecto sobre estrategia de Landing (Sub-tarea 0.4.2) para continuar con implementación.
