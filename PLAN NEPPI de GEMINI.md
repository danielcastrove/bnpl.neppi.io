# Plan de Desarrollo Neppi - Gestionado por Gemini

Este documento detalla el plan de desarrollo completo para el proyecto Neppi. El estado de cada tarea se actualizará aquí a medida que avancemos en la implementación.

**Leyenda de Estado:**
- ⚪ `[ ]` Pendiente
- 🟡 `[/]` En Progreso
- ✅ `[x]` Completado

---

## **Fase 1: MVP - Ecosistema de Crédito Fundamental**
*(Objetivo: Lanzar un producto funcional que valide el modelo de negocio principal.)*

### ✅ **Módulo 1: Plataforma y Autenticación**
- ✅ `[x]` **Configuración del Proyecto:** Inicializar un proyecto Next.js con TypeScript, ESLint y Prettier.
- ✅ `[x]` **Configuración PWA:** Integrar `next-pwa` y configurar el manifiesto e iconos para la aplicación.
- ✅ `[x]` **Estructura de Directorios:** Crear la estructura de carpetas modular (`/src/app`, `/src/components`, `/src/lib`, etc.).
- ✅ `[x]` **Estilos y UI Base:** Configurar Tailwind CSS y la paleta de colores principal (Morado, inspirado en la estética de Nu) según las directrices de `Shadcn/ui`.
- ✅ `[x]` **Diseño de la Página de Inicio/Login:**
    - ✅ `[x]` Crear la página de entrada (`/`) con el formulario de login.
    - ✅ `[x]` Añadir enlace para "¿Olvidaste tu contraseña?".
    - ✅ `[x]` Añadir CTAs claras para "Registrarse como Comercio" y "Solicitar línea de crédito".
- ✅ `[x]` **Base de Datos y ORM:**
    - ✅ `[x]` Traducir el modelo de datos de `PLANNING.md` al archivo `schema.prisma`.
    - ✅ `[x]` Ejecutar la migración inicial de Prisma para crear las tablas en Supabase.
- ✅ `[x]` **Autenticación y Autorización:**
    - ✅ `[x]` Configurar `NextAuth.js` para autenticación con Correo/Contraseña.
    - ✅ `[x]` Implementar un `middleware` para proteger rutas de API y frontend basado en roles. (Lógica de redirección centralizada en `src/lib/utils.ts`)
- ✅ `[x]` **Implementación del Módulo de Login:** Conectar el formulario de login con NextAuth.js para la autenticación de usuarios.
    - **Plan de Acción Detallado (Ejecutado):**
        - **Rediseño de UI:** Se refactorizó la página de login a un diseño de dos columnas: una sección de marketing a la izquierda (con logo, degradado y beneficios) y el formulario a la derecha.
        - **Componentización:** Se crearon los componentes `MarketingSection.tsx` y `LoginForm.tsx`.
        - **Backend (NextAuth):** Se configuró el `CredentialsProvider` para:
            - Validar los datos de entrada con `zod`.
            - Buscar al usuario en la base de datos.
            - Comparar la contraseña hasheada con `bcrypt`.
            - Inyectar `id` y `role` en el token de sesión.
        - **Frontend (Zustand):** Se creó un store (`authStore.ts`) para gestionar el estado de la UI (spinner, errores).
        - **Seguridad y UX:**
            - Se implementó la redirección automática basada en el rol del usuario.
            - Se protegió el acceso a los dashboards mediante `middleware`.
            - Se añadió la funcionalidad de `logout` con redirección a la página de inicio.
- ✅ `[x]` **Implementación del Módulo de Olvidé Contraseña:** Desarrollar la lógica para el envío de correos de recuperación y el restablecimiento de contraseña.

### ✅ **Módulo 2: Onboarding Automatizado del Comprador**
- ✅ `[x]` **UI del Onboarding:** Desarrollar el formulario de varios pasos para la solicitud de crédito.
- ✅ `[x]` **Carga de Archivos:** Implementar el componente de carga de archivos KYB a Supabase Storage.
- ✅ `[x]` **API de Solicitud:** Crear el endpoint (`/api/v1/credit-applications`) para recibir y validar la solicitud con `Zod`.
- ✅ `[x]` **Servicio de Scoring (Simulado):** Implementar un servicio `ScoringAPIService` que simule la llamada a la API externa.
- ✅ `[x]` **Lógica de Asignación:** Crear la lógica de negocio que asigna `credit_level` y `credit_limit` en la tabla `customers` tras la respuesta del scoring.
- ✅ `[x]` **Dashboard del Comprador:** Desarrollar la vista inicial para que el comprador vea su estado y límite aprobado.

### ✅ **Módulo 3: Onboarding de Comercios**
- ✅ `[x]` **UI y API de Afiliación:** Desarrollar el formulario de afiliación para los comercios y crear los endpoints de API para el registro y gestión de `merchants`.
- ✅ `[x]` **Aprobación (Portal Neppi):** Crear la vista en el portal del `NEPPI_ADMIN` para aprobar/rechazar solicitudes de afiliación.
- ✅ `[x]` **Dashboard Básico del Comercio (Merchant Admin):** Crear una vista simple para que el `MERCHANT_ADMIN` vea el estado de su afiliación.
- ✅ `[x]` **Dashboard Básico del Administrador (Neppi Admin):** Crear una vista simple para que el `NEPPI_ADMIN` vea un resumen de los comercios afiliados.

### **Módulo de Layout y Navegación (Transversal)**
- ✅ `[x]` **Crear DashboardLayout:** Componente de layout con menú lateral, menú superior y área de contenido.
- ✅ `[x]` **Implementar Logout:** Conectar la función de cerrar sesión con NextAuth.js.
- ✅ `[x]` **Integrar Layout en Dashboards:** Aplicar `DashboardLayout` a las páginas de dashboard de comprador, comercio y admin.
- ✅ `[x]` **Actualizar Rutas:** Renombrar páginas y actualizar enlaces/redirecciones para usar rutas únicas.
- ✅ `[x]` **Ajustar Middleware:** Modificar `middleware.ts` para excluir las nuevas rutas de onboarding y dashboard.

---

## **Fase 1.5: Consolidación y Mejoras Clave**
*(Objetivo: Probar, estabilizar y refinar la base de código existente antes de construir nuevas funcionalidades.)*

### **Módulo: Pruebas y Estabilidad**
- 🟡 `[/]` **Pruebas de Login:** Probar exhaustivamente el módulo de login para todos los roles de usuario.
    - **Plan de Pruebas Manuales:**
        1.  **Renderizado Inicial del Formulario:**
            *   **Pasos:** Navegar a la URL de inicio de sesión (`/`).
            *   **Resultado Esperado:** El formulario de inicio de sesión se muestra correctamente con campos para Email y Contraseña, botón "Iniciar Sesión", y enlaces para "Olvidaste tu contraseña", "Registrarse como Comercio" y "Solicitar línea de crédito (Comprador)".
        2.  **Validación de Email (Formato Inválido):**
            *   **Pasos:**
                1.  Ingresar un email con formato incorrecto (ej. "emailinvalido").
                2.  Ingresar una contraseña válida (ej. "password123").
                3.  Hacer clic en "Iniciar Sesión".
            *   **Resultado Esperado:** Se muestra el mensaje de error "Por favor, ingresa un email válido." debajo del campo de email o en el área de mensajes de error. No se realiza ninguna llamada de autenticación.
        3.  **Validación de Contraseña (Corta):**
            *   **Pasos:**
                1.  Ingresar un email válido (ej. "test@example.com").
                2.  Ingresar una contraseña de menos de 6 caracteres (ej. "short").
                3.  Hacer clic en "Iniciar Sesión".
            *   **Resultado Esperado:** Se muestra el mensaje de error "La contraseña debe tener al menos 6 caracteres." debajo del campo de contraseña o en el área de mensajes de error. No se realiza ninguna llamada de autenticación.
        4.  **Inicio de Sesión Fallido (Credenciales Incorrectas):**
            *   **Pasos:**
                1.  Ingresar un email y contraseña que no correspondan a ningún usuario registrado o sean incorrectos.
                2.  Hacer clic en "Iniciar Sesión".
            *   **Resultado Esperado:** Se muestra el mensaje de error "Email o contraseña incorrectos. Por favor, inténtalo de nuevo."
        5.  **Inicio de Sesión Exitoso y Redirección (NEPPI_ADMIN):**
            *   **Pasos:**
                1.  Ingresar credenciales válidas para un usuario con rol `NEPPI_ADMIN`.
                2.  Hacer clic en "Iniciar Sesión".
            *   **Resultado Esperado:** El usuario es redirigido al dashboard de administrador (`/neppi-admin/dashboard`).
        6.  **Inicio de Sesión Exitoso y Redirección (MERCHANT_ADMIN):**
            *   **Pasos:**
                1.  Ingresar credenciales válidas para un usuario con rol `MERCHANT_ADMIN`.
                2.  Hacer clic en "Iniciar Sesión".
            *   **Resultado Esperado:** El usuario es redirigido al dashboard de comercio (`/merchant-dashboard/dashboard`).
        7.  **Inicio de Sesión Exitoso y Redirección (CUSTOMER_USER):**
            *   **Pasos:**
                1.  Ingresar credenciales válidas para un usuario con rol `CUSTOMER_USER`.
                2.  Hacer clic en "Iniciar Sesión".
            *   **Resultado Esperado:** El usuario es redirigido al dashboard de comprador (`/customer-dashboard/dashboard`).
        8.  **Comportamiento del Spinner durante el Login:**
            *   **Pasos:**
                1.  Ingresar credenciales válidas.
                2.  Hacer clic en "Iniciar Sesión".
                3.  Observar el botón "Iniciar Sesión" y el spinner de carga.
            *   **Resultado Esperado:** El botón "Iniciar Sesión" se deshabilita y un spinner de carga (pequeño) aparece dentro del botón mientras se procesa la autenticación. Si hay un spinner de pantalla completa, también debería aparecer.
        9.  **Redirección si ya está Autenticado al Cargar el Componente:**
            *   **Pasos:**
                1.  Iniciar sesión con cualquier rol (ej. `NEPPI_ADMIN`).
                2.  Cerrar el navegador o la pestaña, y volver a abrir la URL de inicio de sesión (`/`) sin cerrar sesión explícitamente.
            *   **Resultado Esperado:** El usuario es automáticamente redirigido a su dashboard correspondiente sin mostrar el formulario de inicio de sesión.
- ✅ `[x]` **Creación de Admin:** Crear un script de seed en Prisma para generar un usuario `NEPPI_ADMIN` de forma consistente.

### **Módulo: Mejoras de Base de Datos y Roles**
- ✅ `[x]` **Ampliar Modelo de Usuario:** Añadir campos de información personal (`name`, `last_name`, `phone_number`, `is_active`, `last_login`, `updated_at`,  , `ip_created`, etc.) al modelo `User`. Asegúrate de que `DATABASE_URL` en `.env` sea correcta y la DB esté accesible.
- ⚪ `[ ]` **Refactorizar Lógica de Roles:** Centralizar y mejorar la implementación de la lógica de permisos y roles.

### **Módulo: Mejoras de Onboarding y Dashboards**
- ⚪ `[ ]` **Mejorar UX de Onboarding:** Refinar los formularios de onboarding con indicadores de progreso y mejor validación.
- ⚪ `[ ]` **Mejorar Dashboards:** Enriquecer los dashboards de todos los roles con KPIs, gráficos y datos más útiles.

---

### **Módulo 4: Gestión de Usuarios por Empresa**
- ⚪ `[ ]` **UI de Invitación:** Crear la interfaz en los portales `MERCHANT_ADMIN` y `CUSTOMER_ADMIN` para invitar nuevos usuarios por email y asignarles un rol.
- ⚪ `[ ]` **API de Invitaciones:** Implementar los endpoints para gestionar las invitaciones y crear los registros en las tablas pivote.

### **Módulo 5: Ciclo de Compra (Básico)**
- ⚪ `[ ]` **UI de Nueva Venta:** Desarrollar el formulario de "Nueva Venta" en el portal del comercio.
- ⚪ `[ ]` **API de Compra:** Crear el endpoint para registrar una `purchase`, validando el crédito disponible y generando las cuotas (`installments`).
- ⚪ `[ ]` **Portal de Supervisión (Neppi)::** Desarrollar la vista para que el `NEPPI_ADMIN` supervise las compras activas.

---

## **Fase 2: Ciclo Financiero y Operativo**
*(Objetivo: Automatizar los flujos de dinero, la gestión de la cartera y la inteligencia de negocio inicial.)*

### **Módulo 1: Gestión de Pagos**
- ⚪ `[ ]` **API de Registro de Pagos:** Crear el endpoint para que un usuario financiero registre el pago de una cuota.
- ⚪ `[ ]` **Lógica de Actualización:** Implementar la lógica para actualizar el estado de la cuota y recalcular el `available_credit` del cliente.
- ⚪ `[ ]` **UI de Pagos:** Desarrollar la interfaz en el portal del comprador para realizar y ver el historial de pagos.

### **Módulo 2: Módulo de Cobranza (Collections)**
- ⚪ `[ ]` **Detección de Mora:** Crear un job recurrente para identificar y marcar cuotas como `OVERDUE`.
- ⚪ `[ ]` **Sistema de Notificaciones:** Implementar notificaciones por email para cuotas próximas a vencer y vencidas.
- ⚪ `[ ]` **Portal de Cobranza (Neppi):** Desarrollar una vista para el `NEPPI_ADMIN` para el seguimiento de la cartera en mora.

### **Módulo 3: Módulo de Liquidaciones (Payouts)**
- ⚪ `[ ]` **Lógica de Cálculo:** Crear la lógica para calcular las liquidaciones pendientes para cada comercio.
- ⚪ `[ ]` **Portal de Liquidaciones (Neppi):** Desarrollar la interfaz para que el `NEPPI_ADMIN` vea y marque liquidaciones como pagadas.
- ⚪ `[ ]` **Dashboard de Liquidaciones (Comercio):** Mostrar el historial de liquidaciones en el portal del `MERCHANT_ADMIN`.

### **Módulo 4: Dashboards y Reportes**
- ⚪ `[ ]` **Dashboard NEPPI_ADMIN:** Desarrollar el dashboard principal con KPIs clave (Cartera Activa, Tasa de Mora, etc.).
- ⚪ `[ ]` **Dashboard MERCHANT_ADMIN:** Desarrollar el dashboard con métricas de ventas y liquidaciones.
- ⚪ `[ ]` **Dashboard CUSTOMER_ADMIN:** Mejorar el dashboard del comprador con gráficos sobre el uso de su crédito.

---

## **Fase 3: Inteligencia y Crecimiento**
*(Objetivo: Optimizar el modelo de riesgo, fomentar la retención de clientes y escalar la plataforma.)*

### **Módulo 1: Motor de Riesgo v2 y "Subida de Nivel"**
- ⚪ `[ ]` **Lógica de "Subida de Nivel":** Diseñar un job que evalúe periódicamente a los clientes con buen historial de pago para proponer un aumento de límite.
- ⚪ `[ ]` **API de Actualización de Límite:** Implementar los endpoints para actualizar el `credit_level` y `credit_limit` de un cliente.
- ⚪ `[ ]` **UI de Aumento de Límite:** Crear la interfaz para que un cliente elegible acepte el nuevo nivel.

### **Módulo 2: Integraciones Externas**
- ⚪ `[ ]` **Widget E-commerce:** Diseñar la especificación y desarrollar un prototipo del widget para tiendas online.
- ⚪ `[ ]` **Integración con Burós de Crédito:** Investigar y crear un placeholder para la conexión con burós de crédito locales.
