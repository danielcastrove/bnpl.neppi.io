# Documento de Planificación de Producto - Neppi v3.0
Fecha: 9 de Julio de 2025
Estado: Revisado y Detallado

1. Visión del Producto
Neppi busca convertirse en la plataforma líder de líneas de crédito B2B, potenciando el crecimiento de las PYMEs al ofrecerles una herramienta para vender más, respaldada por un sistema de financiamiento automatizado, gamificado y seguro para sus clientes empresariales.

2. Problema y Oportunidad
El Problema: Las empresas compradoras necesitan flexibilidad para adquirir insumos sin descapitalizarse, mientras que las vendedoras necesitan vender sin asumir riesgos de crédito y cobranza. Los procesos de crédito tradicionales son manuales, lentos y rígidos.

La Oportunidad: Crear un ecosistema de crédito B2B donde la asignación de líneas de crédito es instantánea y basada en datos, gracias a un motor de scoring. Esto permite a los compradores obtener una línea de crédito rotativa y flexible, y a los vendedores obtener liquidez inmediata. El modelo de niveles de crédito fomenta el buen comportamiento de pago y aumenta el valor de vida del cliente.

3. Perfiles de Usuario (Personas)
- Ana, Dueña del Comercio (MERCHANT_ADMIN): Su objetivo es simple: vender más. Neppi le permite ofrecer crédito instantáneo a sus clientes sin riesgo, con la confianza de que han sido evaluados por un sistema robusto.

- Carlos, Gerente de Compras (CUSTOMER_USER): Su objetivo es gestionar eficientemente el capital de su empresa. Neppi le da una línea de crédito aprobada en minutos para comprar lo que necesita, con planes de pago predecibles. Necesita un portal para ver su límite, su deuda y sus fechas de pago.

- Roberto, Supervisor de Riesgos (NEPPI_ADMIN): Su objetivo es asegurar la salud y el crecimiento de la cartera de créditos. No analiza cada caso manualmente. Su rol es supervisar el rendimiento del motor de scoring automático, gestionar las apelaciones o casos excepcionales que el sistema no pueda resolver, y refinar los parámetros del modelo de riesgo.

4. Flujo de Onboarding y Asignación de Nivel (Proceso Clave)
Este es el flujo automatizado para que una empresa compradora obtenga su línea de crédito:

    1. Registro Inicial: El usuario (ej. Carlos) registra su empresa en el portal de Neppi con un email y contraseña.

    2. Completar Perfil de Empresa: Rellena un formulario con los datos básicos de su negocio (Razón Social, RIF, dirección, etc.).

    3. Carga de Documentos (KYB/KYC): La plataforma le solicita subir los siguientes documentos digitalizados:

    - RIF de la empresa actualizado.

    - Documento constitutivo de la empresa.

    - Copia de la cédula de identidad de al menos un socio/director.

    - Últimas 3 declaraciones de IVA.

    - (Opcional sugerido) 2-3 Referencias comerciales de otros proveedores.

    4. Llamada al Motor de Scoring: Una vez enviados los documentos, el backend de Neppi hace una llamada a la API externa del motor de scoring. Le envía los datos del formulario y los documentos.

    5. Respuesta y Asignación Automática: La API de scoring procesa la información y devuelve un único dato clave: el monto máximo de la línea de crédito (ej. 1.500 USD).

    6. Traducción a Nivel: El sistema de Neppi recibe este monto y, basado en reglas internas, lo traduce a un nivel de gamificación y establece las condiciones:

    - Si el límite es <= $300 -> Nivel Bronce (Inicial 50%).

    - Si el límite es > $300 y <= $750 -> Nivel Plata (Inicial 40%).

    - Si el límite es > $750 y <= $1,500 -> Nivel Oro (Inicial 30%).

    - Si el límite es > $1,500 <= $3,000 -> Nivel Platino (Inicial 20%).

7.  Activación y Notificación: La línea de crédito se activa inmediatamente. El sistema actualiza el perfil del comprador con su nivel y límite, y le notifica por email que su línea de crédito está lista para ser usada.

5. Modelo de Datos Detallado: Usuarios y Roles
La estructura está diseñada para soportar múltiples usuarios por empresa, con diferentes permisos.

- users (Tabla de Autenticación Central)

    -Propósito: Almacena las credenciales de inicio de sesión de toda persona que accede a Neppi. Es la tabla auth.users de Supabase.

    -Campos Clave: id, email, password (hasheado), created_at.

- merchants (Tabla de Comercios Afiliados)

    -Propósito: Representa a la empresa que vende a través de Neppi.

    -Campos Clave: id, name (Razón Social), rif, status (PENDING, APPROVED), bank_account_info.

- customers (Tabla de Empresas Compradoras)

    -Propósito: Representa a la empresa que recibe la línea de crédito.

    -Campos Clave: id, name, rif, credit_level (enum: BRONZE, SILVER, etc.), credit_limit (numérico), available_credit (numérico).

- merchant_users (Tabla Pivote para Roles de Comercio)

    -Propósito: Conecta un user con un merchant y le asigna un rol. Permite que un comercio tenga múltiples empleados en la plataforma.

    -Campos Clave: user_id (FK a users.id), merchant_id (FK a merchants.id), role (enum).

- Roles Posibles (enum):

    - ADMIN: Puede gestionar la información del comercio, ver todas las ventas y liquidaciones, e invitar/gestionar a otros usuarios del comercio.

    - OPERATOR: Puede registrar nuevas ventas (ej. un cajero o vendedor), pero no puede ver información financiera sensible ni gestionar usuarios.

    - VIEWER: Solo puede ver el historial de ventas, sin poder realizar acciones.

- customer_users (Tabla Pivote para Roles de Comprador)

    -Propósito: Conecta un user con un customer y le asigna un rol. Permite que la empresa compradora tenga varios empleados usando la plataforma.

    -Campos Clave: user_id (FK a users.id), customer_id (FK a customers.id), role (enum).

- Roles Posibles (enum):

    - ADMIN: Puede ver toda la información de la línea de crédito, el historial de compras, las deudas, y gestionar otros usuarios.

    - FINANCE: Puede ver el historial de compras, fechas de pago y registrar pagos, pero no puede iniciar nuevas compras ni gestionar usuarios.

    - BUYER: Puede ver el límite de crédito disponible e historial de compras, pero no detalles de pago o deudas.

6. Plan de Desarrollo por Fases (Roadmap Revisado)
# Fase 1: MVP - Ecosistema de Crédito Fundamental
(Objetivo: Lanzar un producto funcional que valide el modelo de línea de crédito automatizado).

1. Plataforma Base y Roles: Autenticación para todos los roles.

2. Onboarding de Compradores (Flujo Clave):

    - Desarrollar el flujo completo de solicitud de línea de crédito.

    - Integrar la llamada a la API externa del motor de scoring.

    - Implementar la lógica para recibir el límite, asignar el nivel y activar la cuenta automáticamente.

3. Onboarding de Comercios: Flujo para afiliar comercios a la red Neppi.

4. Ciclo de Compra Simple: Un MERCHANT puede registrar una compra contra la línea de crédito de un CUSTOMER.

5. Gestión de Cartera (Admin): El NEPPI_ADMIN supervisa las solicitudes y las compras activas.

# Fase 2: Ciclo Financiero y Operativo
(Objetivo: Automatizar los flujos de dinero y la gestión).

1. Gestión de Pagos: Implementar el registro de pagos de cuotas. El available_credit del cliente se actualiza.

2. Módulo de Cobranza: Lógica de mora y notificaciones.

3. Módulo de Liquidaciones: Lógica y vistas para gestionar los pagos a los comercios.

4. Dashboards: Dashboards iniciales para todos los roles con KPIs clave.

# Fase 3: Inteligencia y Crecimiento
(Objetivo: Optimizar el modelo y escalar).

1. Motor de Riesgo (v2): Automatizar la asignación de niveles de crédito basada en reglas y datos.

2. Sistema de "Subida de Nivel": Lógica para que los clientes con buen historial de pago puedan solicitar o recibir automáticamente un aumento de su línea de crédito (subir de nivel).

3. Integraciones: Widget para E-commerce, conexión con burós de crédito, etc.