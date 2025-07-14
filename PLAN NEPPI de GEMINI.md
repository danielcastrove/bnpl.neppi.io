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
    - ✅ `[x]` Implementar un `middleware` para proteger rutas de API y frontend basado en roles.
- ✅ `[x]` **Implementación del Módulo de Login:** Conectar el formulario de login con NextAuth.js para la autenticación de usuarios.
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

### 🟡 `[/]` **Módulo de Layout y Navegación (Transversal)**
- ✅ `[x]` **Crear DashboardLayout:** Componente de layout con menú lateral, menú superior y área de contenido.
- ✅ `[x]` **Implementar Logout:** Conectar la función de cerrar sesión con NextAuth.js.
- ✅ `[x]` **Integrar Layout en Dashboards:** Aplicar `DashboardLayout` a las páginas de dashboard de comprador, comercio y admin.
- ✅ `[x]` **Actualizar Rutas:** Renombrar páginas y actualizar enlaces/redirecciones para usar rutas únicas.
- ✅ `[x]` **Ajustar Middleware:** Modificar `middleware.ts` para excluir las nuevas rutas de onboarding y dashboard.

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
