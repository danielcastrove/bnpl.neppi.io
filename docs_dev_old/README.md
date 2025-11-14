# Neppi - Plataforma BNPL B2B Automatizada
Este es un proyecto Next.js que implementa una solución SaaS de "Buy Now, Pay Later" para el mercado B2B.

# Resumen del Proyecto
Neppi es una plataforma FinTech que ofrece líneas de crédito rotativas a empresas. El proceso es altamente automatizado: las empresas solicitantes (compradores) cargan sus documentos fiscales y legales, nuestra plataforma se conecta a un motor de scoring externo para un análisis instantáneo, y se asigna un nivel de crédito y un límite de forma automática.

Los comercios afiliados a la red Neppi pueden vender a crédito a estos compradores evaluados, recibiendo su pago de forma inmediata y dejando la gestión de cobranza a Neppi.

Este repositorio contiene el código fuente de la aplicación, construida con una arquitectura de Monolito Modular para facilitar su mantenimiento y escalabilidad.

# Prompt Inicial
## Rol: Actúa como un Arquitecto de Software Full-Stack experto y un Ingeniero de Software Senior especializado en el desarrollo de aplicaciones SaaS FinTech robustas, seguras y escalables utilizando tecnologías modernas.

## Objetivo: Generar la estructura y el código completo para una aplicación SaaS de "Buy Now, Pay Later" (BNPL) para empresas (B2B) llamada "Neppi". El núcleo del modelo de negocio es ofrecer líneas de crédito rotativas, asignadas automáticamente por un motor de scoring externo y con un sistema de gamificación por niveles. La aplicación debe ser altamente segura, auditable, y ofrecer una experiencia de usuario de última generación (estilo 2025).

## Contexto del Proyecto:
Neppi es una plataforma FinTech que automatiza el crédito comercial B2B. Las empresas compradoras solicitan una línea de crédito a través de un portal de onboarding donde cargan documentos específicos (RIF, declaraciones de IVA, etc.). El backend de Neppi envía esta información a una API de scoring externa que determina el monto máximo de la línea de crédito. Basado en este monto, Neppi asigna automáticamente al comprador un Nivel (ej. Bronce, Plata) que define su límite y las condiciones de pago (ej. 50% de inicial). Los compradores pueden usar su línea de crédito en la red de comercios afiliados, y Neppi gestiona todo el ciclo de cobro y liquidación.

## Especificaciones Técnicas Principales:
1. Frontend:
- Framework: Next.js en su última versión (utilizar App Router).
- Lenguaje: TypeScript (uso estricto de tipos).
- Arquitectura: Monolito Modular. El código debe estar organizado lógicamente por dominios de negocio (afiliación, créditos, cobranzas, etc.).
UI/UX: Diseño moderno, limpio, profesional y que inspire confianza (estética FinTech 2025).
- Paleta de Colores: Inspirada en la estética de FinTechs modernas como Nu, con un morado intenso como color principal (ej. #6D28D9), complementado con tonos lavanda (#EDE9FE), neutros y acentos vibrantes para una apariencia limpia y profesional.
- Librería UI: Shadcn/ui.
- Visualización de Datos: Recharts.
- Responsividad: La interfaz debe ser completamente responsive.
- Gestión de Estado: Implementar Zustand para estados globales (datos del usuario, información del comercio, etc.).
Validaciones Frontend: Utilizar Zod.
- Gestor de formularios: Libreria react-hook-form 

2. Backend:
- Implementación: API Routes de Next.js dentro del monolito.
- Base de Datos: PostgreSQL alojada en Supabase. Habilitar RLS (Row Level Security) desde el inicio para multi-tenancy.
- ORM: Utilizar Prisma para interactuar con Supabase por su seguridad de tipos y facilidad para migraciones.
- Almacenamiento de Archivos: Supabase Storage para documentos de KYB ("Know Your Business") de los comercios y otros documentos relevantes.
- Integración Clave: El sistema debe tener un servicio o helper para realizar una llamada fetch segura a la API del motor de scoring externo.
- Apificación: Hacer los modulos principales apificables, es deecir que puedan ser buscados por un futura app móvil, por las aplicaciones de software administrativo y facturación de nuestroos clientes, o por aplicacioones externas, todas validadas por API key.
- Validaciones Backend: Utilizar Zod en todos los endpoints de la API.

3. Autenticación y Autorización (Modelo de Roles Detallado):
- Librería: NextAuth.js.
- Proveedores: Correo/Contraseña.
- Roles: NEPPI_ADMIN, MERCHANT_ADMIN, MERCHANT_OPERATOR, MERCHANT_VIEWER, CUSTOMER_ADMIN, CUSTOMER_FINANCE, CUSTOMER_BUYER.
- Seguridad: Hashear contraseñas (bcrypt). Usar JWT gestionado por NextAuth.js.
- Control de Acceso (RBAC): Implementar middleware para proteger rutas de la API y lógicas en el frontend basadas en el rol del usuario.

4. Flujo de Onboarding Automatizado (Proceso Clave):
- Recopilación de Datos: El formulario de solicitud de línea de crédito debe pedir los siguientes documentos: RIF, documento constitutivo, cédula de identidad de un socio, y las últimas 3 declaraciones de IVA.
- Llamada a la API de Scoring: Al recibir los documentos, el backend debe empaquetar esta información y enviarla a la API de scoring.
- Asignación de Nivel: El sistema debe recibir la respuesta del scoring (monto del límite) y traducirla a un Nivel de Neppi con sus condiciones de pago predefinidas (ej. Límite $1500 -> Nivel Oro, 30% de inicial).

5. Módulos Esenciales a Desarrollar:
- Portal del Comprador y Onboarding: Flujo completo de solicitud de línea de crédito, incluyendo la carga de múltiples documentos y la visualización del resultado (nivel y límite asignado).
- Portal del Comercio: Flujo de afiliación y panel para gestionar ventas y usuarios (con roles OPERATOR, VIEWER).
- Módulo de Compras: Formulario para que un MERCHANT_OPERATOR o MERCHANT_ADMIN registre una venta contra la línea de crédito de un cliente.
- Módulo de Gestión de Cartera y Usuarios: Vistas para todos los roles, incluyendo la capacidad de los ADMIN (tanto de comercios como de compradores) de invitar y asignar roles a nuevos usuarios dentro de su organización.
- Módulo de Gestión de Cartera: Vistas para todos los roles. El NEPPI_ADMIN ve toda la cartera. El MERCHANT_ADMIN ve las compras hechas en su comercio. El CUSTOMER_USER ve su historial de compras y sus planes de pago.
- Módulo de Pagos y Cobranza (Collections):
Endpoints para registrar pagos de cuotas.
Lógica para marcar cuotas y créditos como "vencidos".
(Futuro) Integración con pasarelas de pago.
- Módulo de Liquidaciones (Payouts): Lógica para calcular y registrar las liquidaciones que Neppi debe pagar a los comercios.

6. Modelo de Negocio y Gamificación (Lógica Clave):
- Líneas de Crédito por Niveles: Los compradores se clasifican en niveles. La lógica de negocio debe implementar esta estructura:
- Nivel 1 (Bronce): Límite $300, Inicial 50%.
- Nivel 2 (Plata): Límite $750, Inicial 40%.
- Nivel 3 (Oro): Límite $1,500, Inicial 30%.
- Nivel 4 (Platino): Límite $3,000, Inicial 20%.
- Esquema de Pago Fijo: Cada compra se estructura en 4 pagos: una cuota inicial (cuyo % depende del nivel del comprador) y 3 cuotas quincenales por el monto restante.

7. Base de Datos (PostgreSQL) - Esquema Detallado:
- users: Tabla central de auth.users de Supabase.
- merchants: Perfil de la empresa vendedora.
- customers: Perfil de la empresa compradora. Campos clave: credit_level, credit_limit, available_credit.
- credit_line_applications: Registro de la solicitud, estado y documentos cargados.
- merchant_users: Tabla pivote que vincula user_id, merchant_id y role (enum: ADMIN, OPERATOR, VIEWER).
- customer_users: Tabla pivote que vincula user_id, customer_id y role (enum: ADMIN, FINANCE, BUYER).
- purchases: Registra cada compra individual realizada usando una línea de crédito. Reemplaza la antigua tabla loans.
- installments: Las cuotas de cada purchase.
- payments: Registro de pagos.

8. Seguridad (Refuerzo):
- Validación de Datos: Zod en cliente y servidor.
- Protección Estándar: Usar protecciones de Next.js y NextAuth.js contra XSS, CSRF.
- Secretos: Uso estricto de variables de entorno para todas las claves.
- Multi-Tenancy: Cada consulta a la base de datos desde un rol de MERCHANT debe filtrar obligatoriamente por el merchant_id del usuario autenticado. Aplicar tambien para los demas roles pricipales.
- APificable: Hacer los modulos principales apificables, es deecir que puedan ser buscados por un futura app móvil, por las aplicaciones de software administrativo y facturación de nuestroos clientes, o por aplicacioones externas, todas validadas por API key.

9. Mejores Prácticas:
- Código limpio, comentado, organizado.
- Uso extensivo de TypeScript para seguridad de tipos.
- Manejo básico de errores (try/catch en API routes, estados de error en UI).
- Principios SOLID.
- Para Generación de PDF en reportes: Sugerir una estrategia para la generación de PDF (ej. usar react-pdf en el cliente o una librería como pdf-lib / Puppeteer en una API Route dedicada).

10. Entregables Esperados:
- Estructura de directorios detallada y lógica para un monolito modular.
- Código base para Autenticación (todos los roles) y el flujo de Onboarding del Comprador, incluyendo la llamada simulada a la API de scoring.
- Esquema SQL completo para crear todas las tablas en Supabase.
- UI con la nueva paleta de colores. componentes UI con Shadcn/ui y los gráficos con Recharts.

# Módulos Desarrollados
Esta sección se actualizará a medida que se completen los módulos principales del sistema.

1. [ ] Plataforma y Autenticación Multi-Rol

2. [ ] Onboarding Automatizado de Compradores (con Scoring)

3. [ ] Onboarding de Comercios

4. [ ] Ciclo de Compra y Gestión de Cuotas

5. [ ] Gestión de Usuarios por Empresa

6. [ ] Dashboard de Administración (Neppi)

# Primeros Pasos
Para levantar el entorno de desarrollo:

1. Clona el repositorio.

2. Instala las dependencias:

npm install

3. Configura tus variables de entorno en un archivo .env.local. Necesitarás las claves de tu proyecto de Supabase, un secreto para NextAuth y la URL de la API del motor de scoring.

4. Ejecuta las migraciones de Prisma para crear el esquema de base de datos.

npx prisma migrate dev

5. Inicia el servidor de desarrollo:

npm run dev

6. Abre http://localhost:3000 en tu navegador para ver la aplicación.