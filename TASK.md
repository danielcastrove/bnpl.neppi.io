# Neppi - Registro de Tareas (v3)
Última Actualización: 14 de Julio de 2025

# Leyenda de Estado
⚪ [ ] Pendiente
🟡 [/] En Progreso
✅ [x] Completado

# Fase 1.5: Consolidación y Mejoras Clave
## Módulo: Pruebas y Estabilidad
- 🟡 [/] Probar exhaustivamente el módulo de login para todos los roles de usuario.
    - **Plan de Pruebas Manuales:** (Ver `PLAN NEPPI de GEMINI.md` para detalles)
        1.  Renderizado Inicial del Formulario.
        2.  Validación de Email (Formato Inválido).
        3.  Validación de Contraseña (Corta).
        4.  Inicio de Sesión Fallido (Credenciales Incorrectas).
        5.  Inicio de Sesión Exitoso y Redirección (NEPPI_ADMIN).
        6.  Inicio de Sesión Exitoso y Redirección (MERCHANT_ADMIN).
        7.  Inicio de Sesión Exitoso y Redirección (CUSTOMER_USER).
        8.  Comportamiento del Spinner durante el Login.
        9.  Redirección si ya está Autenticado al Cargar el Componente.
- ✅ [x] Crear un usuario NEPPI_ADMIN vía script (seed) para facilitar las pruebas.

## Módulo: Mejoras de Base de Datos y Roles
- ✅ [x] Añadir campos de información relevantes a la tabla `User` (ej. `name`, `last_name`, `phone_number`, `is_active`, `last_login`, `updated_at`,etc.).
- ⚪ [ ] Refactorizar y mejorar la implementación de la lógica de roles y permisos.

## Módulo: Mejoras de Onboarding
- ⚪ [ ] Mejorar la UX/UI de los formularios de onboarding del Comprador y del Comercio (indicadores de progreso, validación mejorada).
- ⚪ [ ] Reforzar las validaciones del backend (Zod) en los endpoints de onboarding.

## Módulo: Mejoras de Dashboards
- ⚪ [ ] Mejorar el dashboard del NEPPI_ADMIN con KPIs y listas de acciones pendientes.
- ⚪ [ ] Mejorar el dashboard del MERCHANT_ADMIN con métricas de ventas y gráficos.
- ⚪ [ ] Mejorar el dashboard del CUSTOMER_USER con una visualización de crédito más clara e historial de compras.

---

# Fase 1: MVP - Ecosistema de Crédito Fundamental
## Módulo: Plataforma y Autenticación
- ✅ [x] Configurar proyecto Next.js con la nueva paleta de colores inspirada en Nu (morado intenso).
- ✅ [x] Implementar esquema de DB v3 en Supabase, incluyendo tablas pivote merchant_users y customer_users con sus respectivos enums de roles.
- ✅ [x] Configurar NextAuth.js para manejar la autenticación y el acceso basado en los roles detallados. (Completado)
- ✅ [x] Crear layouts y middleware que restrinjan el acceso a páginas y componentes según el rol del usuario.

## Módulo: Onboarding Automatizado del Comprador
- ✅ [x] Crear API endpoint para recibir la solicitud de línea de crédito.
- ✅ [x] Desarrollar el formulario de onboarding del comprador con campos para subir múltiples archivos (RIF, IVA, etc.).
- ✅ [x] Implementar el servicio ScoringAPIService que se encargue de la lógica de fetch a la API de scoring externa.
- ✅ [x] Crear la lógica en el backend que, tras una respuesta exitosa del scoring, actualice la tabla customers con el credit_limit y credit_level.
- ✅ [x] Desarrollar la interfaz del dashboard del comprador para mostrar su nivel y límite una vez aprobado.

## Módulo: Onboarding de Comercios
- ✅ [x] Crear API endpoints para el registro y gestión de merchants.
- ✅ [x] Desarrollar el formulario de afiliación para comercios.
- ✅ [x] En el panel del NEPPI_ADMIN, crear la vista para aprobar/rechazar comercios.

## Módulo: Gestión de Usuarios por Empresa
- ⚪ [ ] Crear la interfaz para que un MERCHANT_ADMIN pueda invitar a un nuevo usuario (por email) y asignarle un rol (OPERATOR o VIEWER).
- ⚪ [ ] Crear la interfaz para que un CUSTOMER_ADMIN pueda invitar a un nuevo usuario y asignarle un rol (FINANCE o BUYER).
- ⚪ [ ] Implementar los endpoints de API para manejar estas invitaciones y la creación de los registros correspondientes en las tablas pivote.

## Módulo: Ciclo de Compra y Gestión de Cartera (Admin)
- ⚪ [ ] Crear API endpoint para registrar una purchase. Debe validar el rol del usuario y el available_credit del comprador.

- ⚪ [ ] Desarrollar el formulario de "Nueva Venta" en el panel del comercio.

- ⚪ [ ] En el panel del NEPPI_ADMIN, desarrollar la vista de supervisión de la cartera (lista de compras activas).

# Fase 2: Ciclo Financiero y Operativo
## Módulo: Gestión de Pagos
- ⚪ [ ] Crear API endpoint para que un CUSTOMER_FINANCE o CUSTOMER_ADMIN registre un pago de una cuota.

- ⚪ [ ] Implementar la lógica para que un pago actualice el estado de la installment y recalcule el available_credit del customer.

- ⚪ [ ] Desarrollar la interfaz en el portal del comprador para realizar y ver el historial de pagos.

## Módulo: Cobranza
- ⚪ [ ] Crear un job o script recurrente que identifique las cuotas vencidas y actualice su estado a OVERDUE.

- ⚪ [ ] Implementar un sistema de notificaciones por email (placeholder inicial) para cuotas próximas a vencer y cuotas vencidas.

- ⚪ [ ] Desarrollar una vista en el panel del NEPPI_ADMIN para el seguimiento de la cartera en mora.

## Módulo: Liquidaciones a Comercios
- ⚪ [ ] Crear la lógica para calcular las liquidaciones pendientes para cada comercio.

- ⚪ [ ] Desarrollar la interfaz en el panel del NEPPI_ADMIN para ver y marcar liquidaciones como pagadas.

- ⚪ [ ] En el panel del MERCHANT_ADMIN, mostrar el historial de liquidaciones recibidas y pendientes.

## Módulo: Dashboards
- ⚪ [ ] Desarrollar el dashboard principal para el NEPPI_ADMIN con KPIs (ej. Cartera Activa, Tasa de Mora, Nuevos Clientes).

- ⚪ [ ] Desarrollar el dashboard para el MERCHANT_ADMIN (ej. Ventas totales con Neppi, Próxima liquidación).

- ⚪ [ ] Mejorar el dashboard del CUSTOMER_ADMIN con gráficos sobre su uso de la línea de crédito.

# Fase 3: Inteligencia y Crecimiento
## Módulo: Motor de Riesgo y "Subida de Nivel"
- ⚪ [ ] Refinar la integración con el motor de scoring para enviar más datos y obtener análisis más precisos.

- ⚪ [ ] Diseñar la lógica para la "subida de nivel": un job que evalúe periódicamente a los clientes con buen historial de pago.

- ⚪ [ ] Implementar la funcionalidad para que un cliente elegible pueda solicitar o aceptar un aumento de su línea de crédito.

- ⚪ [ ] Crear los endpoints de API y la lógica de negocio para actualizar el credit_level y credit_limit de un cliente.

## Módulo: Integraciones
- ⚪ [ ] Diseñar la especificación para un Widget/SDK de E-commerce que los comercios puedan integrar en sus tiendas online.

- ⚪ [ ] Desarrollar un prototipo del Widget de E-commerce.

- ⚪ [ ] Investigar y crear un placeholder para la conexión con burós de crédito locales para enriquecer el motor de scoring.