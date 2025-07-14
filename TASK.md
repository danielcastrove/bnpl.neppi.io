# Neppi - Registro de Tareas (v3)
Última Actualización: 9 de Julio de 2025

# Leyenda de Estado
⚪ [ ] Pendiente

🟡 [/] En Progreso

✅ [x] Completado

# Fase 1: MVP - Ecosistema de Crédito Fundamental
Módulo: Plataforma y Autenticación
- ⚪ [ ] Configurar proyecto Next.js con la nueva paleta de colores inspirada en Nu (morado intenso).

- ⚪ [ ] Implementar esquema de DB v3 en Supabase, incluyendo tablas pivote merchant_users y customer_users con sus respectivos enums de roles.

- ⚪ [ ] Configurar NextAuth.js para manejar la autenticación y el acceso basado en los roles detallados (ej. MERCHANT_OPERATOR, CUSTOMER_FINANCE).

- ⚪ [ ] Crear layouts y middleware que restrinjan el acceso a páginas y componentes según el rol del usuario.

Módulo: Onboarding Automatizado del Comprador
- ⚪ [ ] Crear API endpoint para recibir la solicitud de línea de crédito.

- ⚪ [ ] Desarrollar el formulario de onboarding del comprador con campos para subir múltiples archivos (RIF, IVA, etc.).

- ⚪ [ ] Implementar el servicio ScoringAPIService que se encargue de la lógica de fetch a la API de scoring externa.

- ⚪ [ ] Crear la lógica en el backend que, tras una respuesta exitosa del scoring, actualice la tabla customers con el credit_limit y credit_level.

- ⚪ [ ] Desarrollar la interfaz del dashboard del comprador para mostrar su nivel y límite una vez aprobado.

## Módulo: Onboarding de Comercios
- ⚪ [ ] Crear API endpoints para el registro y gestión de merchants.

- ⚪ [ ] Desarrollar el formulario de afiliación para comercios.

- ⚪ [ ] En el panel del NEPPI_ADMIN, crear la vista para aprobar/rechazar comercios.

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