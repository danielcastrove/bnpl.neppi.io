#contexto para agente ia de vibecoding
Para entrar en contexto con el proyecto, recuerdes lo que hemos hecho y seguir con el plan la planificación y las pruebas sigue los siguientes pasos: 1. Sigue las reglas del proyecto, las reglas globales y de gemini cli si estamos alli, lee el archivo "gemini.md" si existe. 2. Para entrar en contexto con el proyecto "Neppi" que estamos haciendo lee el archivo README.md, y para ver el resumen del proyecto de como va leer el archivo: "Resumen Modelo de Negocio Neppi vs1.md". 3. Para saber sobre los requerimientos completos del proyecto expresados en un Documento de Requisitos de Producto (PRD) lee el archivo: "PRD.md". 4. Para saber la planificación general proporcioonada lee el archivo PRD.md (general) y PLANNING.md (especifica derivada del archivo PRD.md), si no existe PLANNING.md obvia esta peticion. 5. Para saber el desgloce de tareas del proyeecto lee TASK.md y para saber el plan de desarrollo trasado por ti inteligencia artifical y valiidado por mi lee el archivo resumen-refactorizacion.md  6. Luego de leer todos los documentoos en la primera sesion se ideo un plan de acciion que debes seguir en el archivo PLANNING.md,  este plan es el plan operativo inicial para sacar el proyecto, el plan geneal y completo esta en PRD.md, las tareas de la plaificación debes redactarlas en TASK.md y el PLAN de ejecución de desarrollo esta en resumen-refactorizacion.md. Si PLANNING.md o PRD.md o resumen-refactorizacion.md oo TASK.md no existen no leas estos archivos. - Tambien Revisa tu historial de memooria y/o chat actual para que veas donde quedamos y sigamos adelante. - El archivo principal de las tareas que tu sigues es TASK.md y al terminiar una actualizas tambiien el global que esta README.md, si no existe TASK.md obvia esta peticion. Al archivo TASK.MD solo debe actualizarce lo nuevo, es decir que si tiene ya data verificar que se agrega nuevo, que se cambia de estatus, pero lo que ya esta realizazo se queda en la zoona de historial realizado y lo que esta por hacer tambien salvo que cambie de estatus.

# Neppi - Plataforma BNPL B2B Automatizada
Este es un proyecto Next.js que implementa una solución SaaS de "Buy Now, Pay Later" para el mercado B2B.

# Resumen del Proyecto
Neppi es una plataforma FinTech que ofrece líneas de crédito rotativas a empresas. El proceso es altamente automatizado: las empresas solicitantes (compradores) cargan sus documentos fiscales y legales, nuestra plataforma se conecta a un motor de scoring externo para un análisis instantáneo, y se asigna un nivel de crédito y un límite de forma automática.

Los comercios afiliados a la red Neppi pueden vender a crédito a estos compradores evaluados, recibiendo su pago de forma inmediata y dejando la gestión de cobranza a Neppi.

Este repositorio contiene el código fuente de la aplicación, construida con una arquitectura de Monolito Modular para facilitar su mantenimiento y escalabilidad.

# Resumen del PRD

Este documento resume los requisitos clave del Producto Mínimo Viable (MVP) de Neppi, basado en el PRD v4.0.

## 1. Objetivo Principal del MVP

1. Construir una Progressive Web App (PWA) funcional en 8 semanas para validar el ciclo de negocio completo	:

2. Solicitud de Crédito (Onboarding)

3. Aprobación de Crédito

4. Compra/Venta con Crédito

5. Cobranza y Pago de Cuotas

6. Liquidación de Comisiones

## 2. Concepto Clave: "Mago de Oz" (MVP Manual)

Punto Crítico: En esta v1.0, los procesos de aprobación y conciliación NO son automáticos. El software debe construirse para facilitar la intervención manual:

- Aprobación de Crédito (Flujo 1): El NEPPI_ADMIN revisa las solicitudes, los documentos y la sugerencia de la API de scoring, y aprueba o rechaza manualmente la línea de crédito, asignando el Nivel y el Límite.

- Conciliación de Pagos (Flujo 4): El Comprador sube un comprobante de pago (voucher). El MERCHANT_ADMIN (Vendedor) verifica manualmente el pago en su cuenta bancaria y luego marca la cuota como "Pagada" en el sistema.

## 3. Roles de Usuario (Multi-Tenancy)

El sistema debe soportar 3 jerarquías de usuarios (y sus roles "Extra" para delegación):

1. NEPPI_ADMIN / NEPPI_EXTRA: Super-administradores de la plataforma.

2. MERCHANT_ADMIN / MERCHANT_EXTRA: Los Vendedores/Comercios.

3. CUSTOMER_ADMIN / CUSTOMER_EXTRA: Los Compradores/Clientes (PYMES).

## 4. Stack Tecnológico Obligatorio

- Framework: Next.js (App Router)

- Lenguaje: TypeScript (estricto)

- Base de Datos: PostgreSQL (en Supabase)

- ORM: Prisma

- Autenticación: NextAuth.js (v5+)

- UI: Shadcn/ui

- Gráficos: Recharts

- Estado: Zustand

- Validación: Zod + React-Hook-Form

- Almacenamiento: Supabase Storage (para documentos y vouchers)

## 5. Principios de Arquitectura

- Monolito Modular: Organizado por dominios (auth, onboarding, purchases, etc.).

- API-First: El backend debe ser apificable para futuro consumo móvil.

- Seguridad (RLS): Implementar Row Level Security en Supabase desde el inicio para garantizar multi-tenancy.

- Multimoneda: Manejar USD y Bs. (requiere un CRON job para la tasa BCV).

## 6. Flujos de Negocio Críticos (Resumen)

1. Onboarding (Flujo 1 y 2):

- Comprador/Vendedor se registra.

- Comprador sube documentos (credit_line_applications).

- Backend llama a API de Scoring externa y guarda la respuesta.

- NEPPI_ADMIN aprueba manualmente la solicitud (Flujo "Mago de Oz").

2. Ciclo de Compra (Flujo 3):

- Vendedor (MERCHANT_ADMIN) inicia la venta y busca al Cliente por RIF.

- Vendedor ingresa el Monto Total de la Factura.

- El sistema calcula el pago:

	* Inicial: Basada en el Nivel del Cliente.

	* Monto Financiado: (Total - Inicial).

	* Monto No Financiado: Si (Total - Inicial) > Límite Disponible, la diferencia se paga hoy.

	* Cuotas: 3 cuotas (a 15 o 7 días).

- Comprador acepta la compra (vía QR, Token/Clave, o aceptación web).

- Se reduce el available_credit del Comprador.

3. Ciclo de Pago (Flujo 4):

- Comprador (CUSTOMER_ADMIN) va a "Pagar Cuotas".

- Sube el comprobante de pago (formulario manual).

- La cuota cambia a status: "En Conciliación".

- Vendedor (MERCHANT_ADMIN) ve el pago, lo verifica en su banco y lo confirma manualmente en el portal.

- El available_credit del Comprador se restituye.

4. CRON Jobs (Tareas de Fondo):

- Actualizar tasa BCV.

- Marcar cuotas como OVERDUE (Vencidas).

- Enviar recordatorios de pago (email/SMS/WA).

- Calcular comisiones diarias para cobrar a Vendedores.


# Prompt Inicial que se uso para hacer la pimerra version
# Rol: 
Actúa como un Arquitecto de Software Full-Stack experto y un Ingeniero de Software Senior especializado en el desarrollo de aplicaciones SaaS FinTech robustas, seguras y escalables utilizando tecnologías modernas.

#Objetivo: 
Generar la estructura y el código completo para una aplicación SaaS de "Buy Now, Pay Later" (BNPL) para empresas (B2B) llamada "Neppi". El núcleo del modelo de negocio es ofrecer líneas de crédito rotativas en las compras, asignadas automáticamente por un motor de scoring externo y con un sistema de gamificación por niveles. La aplicación debe ser altamente segura, auditable, y ofrecer una experiencia de usuario de última generación (estilo fintech 2025).

# Contexto del Proyecto:
Neppi es una plataforma FinTech que automatiza el crédito comercial B2B. Las empresas compradoras solicitan una línea de crédito a través de un portal de onboarding donde cargan documentos específicos (RIF, declaraciones de IVA, etc.). El backend de Neppi envía esta información a una API de scoring externa que determina el monto máximo de la línea de crédito. Basado en este monto, Neppi asigna automáticamente al comprador un Nivel (ej. Bronce, Plata) que define su límite y las condiciones de pago (ej. 50% de inicial). Los compradores pueden usar su línea de crédito en la red de comercios afiliados, y Neppi gestiona todo el ciclo de cobro y liquidación de los pagos al comercio.

# Especificaciones Técnicas Principales:
1. Frontend:
- Framework: Next.js en su última versión (utilizar App Router).
- Lenguaje: TypeScript (uso estricto de tipos).
- Arquitectura: Monolito Modular. El código debe estar organizado lógicamente por dominios de negocio (afiliación, créditos, cobranzas, etc.).
UI/UX: Diseño moderno, limpio, profesional y que inspire confianza (estética FinTech 2025).
- Paleta de Colores: Inspirada en la estética de FinTechs modernas como Nu bank o nequi con un morado intenso como color principal (ej. #6D28D9), complementado con tonos lavanda (#EDE9FE), neutros y acentos vibrantes para una apariencia limpia y profesional.
- Librería UI: Shadcn/ui.
- Visualización de Datos: Recharts.
- Responsividad: La interfaz debe ser completamente responsive.
- Gestión de Estado: Implementar Zustand para estados globales (datos del usuario, información del comercio, etc.).
- Validaciones Frontend: Utilizar Zod.
- Gestor de formularios: Libreria react-hook-form 

2. Backend:
- Hacer la app como una progrevie web app (PWA)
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
- Roles: NEPPI_ADMIN, NEPPI_EXTRA, MERCHANT_ADMIN, MERCHANT_EXTRA (u otro nombre de perfil ya que es dinamico y se asignnan los modulos del sistema que puede usar), CUSTOMER_ADMIN, CUSTOMER_EXTRA (u otro nombre de perfil ya que es dinamico y se asignnan los modulos del sistema que puede usar).
- Seguridad: Hashear contraseñas (bcrypt). Usar JWT gestionado por NextAuth.js.
- Control de Acceso (RBAC): Implementar middleware para proteger rutas de la API y lógicas en el frontend basadas en el rol del usuario.

4. Flujo de Onboarding Automatizado (Proceso Clave):
- Recopilación de Datos: El formulario de solicitud de línea de crédito debe pedir los siguientes documentos: RIF, documento constitutivo, cédula de identidad de un socio, referencia bancaria y las últimas 3 declaraciones de IVA.
- Llamada a la API de Scoring: Al recibir los documentos, el backend debe empaquetar esta información y enviarla a la API de scoring.
- Asignación de Nivel: El sistema debe recibir la respuesta del scoring (monto del límite) y traducirla a un Nivel de Neppi con sus condiciones de pago predefinidas (ej. Límite $1500 -> Nivel Oro, 30% de inicial).

5. Módulos Esenciales a Desarrollar:
- Portal del Comprador y Onboarding: Flujo completo de solicitud de línea de crédito, incluyendo la carga de múltiples documentos y la visualización del resultado (nivel y límite asignado).
- Portal del Comercio: Flujo de afiliación y panel para gestionar ventas y usuarios Extra(con roles).
- Módulo de Compras: Formulario para que un MERCHANT_EXTRA o MERCHANT_ADMIN registre una venta contra la línea de crédito de un cliente.
- Módulo de Gestión Usuarios: Vistas para todos los roles, Neppi Admin ve un crud de usuarios, incluyendo la capacidad de los ADMIN (tanto de comercios como de compradores) de crear usuarios anexos y asignar roles a nuevos usuarios dentro de su organización.
- Módulo de Gestión de Cartera: Vistas para todos los roles. El NEPPI_ADMIN ve toda la cartera. El MERCHANT_ADMIN ve las compras hechas en su comercio. El CUSTOMER_USER ve su historial de compras y sus planes de pago.
- Módulo de Pagos y Cobranza (Collections): Endpoints para registrar pagos de cuotas. Lógica para marcar cuotas y créditos como "vencidos". (Futuro) Integración con pasarelas de pago.
- Módulo de Liquidaciones (Payouts): Lógica para calcular y registrar las liquidaciones que los compradores pagan al comercio y modulo que el comercio debe pagar a Neppi por comisiones por ventas. (Futuro, nosotros demos el capital al comercio, ahorita el comprador paga una inicial y 3 cuotas iguales sin intereses cada 15 días al comercio, y al comercio se le deescontara automaticamentee con un api de opebankinng diariamete el monto de su comision generada por venntas diarias)

6. Modelo de Negocio y Gamificación (Lógica Clave):
- Líneas de Crédito por Niveles: Los compradores se clasifican en niveles. La lógica de negocio debe implementar esta estructura:
- Nivel 1 (Bronce): Límite $300, Inicial 50%.
- Nivel 2 (Plata): Límite $750, Inicial 40%.
- Nivel 3 (Oro): Límite $1,500, Inicial 30%.
- Nivel 4 (Platino): Límite $3,000, Inicial 20%.
- Esquema de Pago Fijo: Cada compra se estructura en 4 pagos: una cuota inicial (cuyo % depende del nivel del comprador) y 3 cuotas iguales sin intereses cada 15 días por el monto restante, si el vendedor es una empresa de alimentos son 3 cuotas cada 7 días.

7. Base de Datos (PostgreSQL) - Esquema Detallado Inicial:
- users: Tabla central de auth.users de Supabase. tiene una columna tipo de usuario (NEPPI_ADMIN, MERCHANT_ADMIN, CUSTOMER_ADMIN, NEPPI_EXTRA, MERCHANT_EXTRA, CUSTOMER_EXTRA)
- merchants: Perfil de la empresa vendedora.
- customers: Perfil de la empresa compradora. Campos clave: credit_level, credit_limit, available_credit.
- credit_line_applications: Registro de la solicitud, estado y documentos cargados.
- purchases: Registra cada compra individual realizada usando una línea de crédito. Reemplaza la antigua tabla loans.
- installments: Las cuotas de cada purchase.
- payments: Registro de pagos.
- modulo: modulo del sistema para asignnarle permiso a u usuario extra
- roles: id modulo, id del usuario, nombre del rol (NEPPI_EXTRA, CUSTOMER_EXTRA, MERCHANT_EXTRA, etc),  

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
- Documentación actualizada.


# Módulos Desarrollados
Esta sección se actualizará a medida que se completen los módulos principales del sistema.

## Desarrollos Viejos Raalizadoos que hay que revisar y refactorizar: 

##**Fase 1: MVP - Ecosistema de Crédito Fundamental**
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
- ✅ `[x]` **Ajustar Middleware:** Modificar `middleware.ts` para excluir las nuevas rutas de onboarding y dashboard.
 `[x]` **Pruebas de Login:** Probar exhaustivamente el módulo de login para todos los roles de usuario.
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

---

## 📦 Módulos Desarrollados Recientes

### ✅ Módulo 0: Plataforma y Autenticación (60% Completado - 21/11/2025)

#### **Sub-módulo: Landing/Home Page** ✅
- **MarketingSection.tsx** refactorizado con diseño FinTech 2025
  - Hero section con gradientes modernos y elementos decorativos
  - Cards glassmorphism para Vendedores y Compradores
  - Stats/beneficios clave con iconos de Lucide
  - Efectos visuales: grid pattern, círculos blur, líneas diagonales
  - Footer mejorado con badges profesionales
- Diseño responsive (mobile-first)
- Decisión estratégica: Mantener login en home para MVP (simplicidad)

#### **Sub-módulo: Login** ✅
- **LoginForm.tsx** mejorado con estándares FinTech 2025
  - Toggle mostrar/ocultar contraseña (Eye/EyeOff de Lucide)
  - Validación con Zod + React-Hook-Form
  - Gradientes modernos en título y botón
  - Error box con diseño sutil
  - Loader animado (Lucide Loader2)
  - Accesibilidad mejorada (aria-labels)
  - Botones de registro diferenciados por color (purple para Merchant, indigo para Customer)

#### **Sub-módulo: Recuperación de Contraseña** ✅
- **Base de datos:** Tabla `password_reset_tokens` creada
  - Relación bidireccional con User
  - Token UUID + expiración (1 hora)
  - Índices optimizados
  
- **Backend - API Routes:**
  - `/api/v1/auth/forgot-password` (POST): Solicitud de recuperación
    - Validación Zod
    - Generación token UUID
    - Limpieza de tokens previos
    - Envío de email (simulado para MVP)
    - Respuesta genérica por seguridad
  - `/api/v1/auth/reset-password` (POST): Reseteo de contraseña
    - Validación robusta (min 8 chars, mayúscula, minúscula, número)
    - Verificación token no expirado
    - Hash bcrypt
    - Eliminación de token usado

- **Frontend - Páginas:**
  - `/forgot-password/page.tsx` refactorizado:
    - Diseño FinTech 2025 con iconos Mail y CheckCircle
    - Vista de éxito con instrucciones claras
    - Conexión con API real
  - `/reset-password/[token]/page.tsx` creado:
    - Validación formato UUID en useEffect
    - Doble toggle Eye/EyeOff (nueva contraseña + confirmar)
    - Requisitos de contraseña visibles
    - Estados: validando, token inválido, formulario, éxito
    - Redirección automática a login tras 3 segundos

- **Servicio de Email:**
  - `src/lib/email/sendResetPasswordEmail.ts`
  - Simulación con console.log (MVP)
  - Template HTML profesional preparado para integración futura (Resend, SendGrid, AWS SES)

#### **Archivos Creados/Modificados en esta sesión:**
- `prisma/schema.prisma` (modelo PasswordResetToken + relación)
- `src/components/auth/MarketingSection.tsx` (refactorizado - 162 líneas)
- `src/components/auth/LoginForm.tsx` (mejorado - 227 líneas)
- `src/app/(auth)/forgot-password/page.tsx` (refactorizado - 188 líneas)
- `src/app/(auth)/reset-password/[token]/page.tsx` (nuevo - ~400 líneas)
- `src/app/api/v1/auth/forgot-password/route.ts` (nuevo - ~120 líneas)
- `src/app/api/v1/auth/reset-password/route.ts` (nuevo - ~140 líneas)
- `src/lib/email/sendResetPasswordEmail.ts` (nuevo - ~180 líneas)

#### **Pendiente para completar Módulo 0:**
- Sub-tarea 0.4.6: Registro y Onboarding de Comprador (separar registro del wizard)
- Sub-tarea 0.4.7: Registro y Onboarding de Vendedor (separar registro del wizard)
- Sub-tarea 0.4.8: Middleware y Protección de Rutas (revisión completa)
- Sub-tarea 0.4.9: Testing E2E y UX Final (todos los flujos)