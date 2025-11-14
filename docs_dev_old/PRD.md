# **Documento de Requisitos de Producto (PRD) \- Neppi v1.0**

Autor: Equipo Fundador de Neppi  
Fecha: 11 de Julio de 2025  
Estado: Definido  
Versión: 1.0

## **1\. Introducción y Visión del Producto**

Neppi es una plataforma FinTech (SaaS) diseñada para revolucionar el crédito comercial en el mercado B2B. La visión es convertirse en la herramienta de financiamiento predilecta para las PYMEs, permitiéndoles aumentar sus ventas al ofrecer líneas de crédito instantáneas y flexibles a sus clientes empresariales, sin asumir el riesgo de crédito ni la carga operativa de la cobranza.

El núcleo del producto es un sistema que asigna **líneas de crédito rotativas** a empresas compradoras de manera **automatizada**, utilizando un motor de scoring externo y un sistema de **gamificación por niveles** que recompensa el buen comportamiento de pago.

## **2\. Problema y Oportunidad de Mercado**

### **2.1. El Problema**

Las pequeñas y medianas empresas enfrentan una encrucijada crítica en el comercio B2B:

* **Para el Vendedor (Comercio):** Ofrecer crédito es necesario para competir y vender más, pero implica un alto riesgo de impago, impacta negativamente su flujo de caja y genera una carga administrativa enorme en la gestión de cobranza.  
* **Para el Comprador (Cliente):** El acceso a líneas de crédito tradicionales para la compra de insumos es lento, burocrático y, a menudo, inaccesible, lo que limita su capacidad de crecimiento y gestión de inventario.

### **2.2. La Oportunidad**

Existe una clara oportunidad para una solución tecnológica que actúe como un intermediario de confianza, resolviendo los problemas de ambas partes:

* **Provee liquidez inmediata** al vendedor.  
* **Otorga financiamiento instantáneo** y flexible al comprador.  
* **Automatiza y centraliza** todo el proceso de análisis de riesgo y cobranza, haciéndolo eficiente y escalable.

## **3\. Perfiles de Usuario (Personas)**

| Rol | Persona | Objetivo Principal | Necesidades Clave |
| :---- | :---- | :---- | :---- |
| **MERCHANT\_ADMIN** | **Ana, Dueña de Comercio** | Aumentar sus ventas B2B ofreciendo crédito sin riesgo ni complicaciones. | Un proceso de afiliación rápido, una forma sencilla de registrar ventas a crédito y un dashboard para ver sus liquidaciones. |
| **CUSTOMER\_ADMIN** | **Carlos, Gerente de Compras** | Adquirir insumos para su empresa de forma ágil, sin descapitalizarse. | Un proceso de solicitud de crédito instantáneo, un portal claro para ver su límite disponible, historial de compras y fechas de pago. |
| **NEPPI\_ADMIN** | **Roberto, Supervisor de Riesgos** | Asegurar el crecimiento saludable de la cartera de créditos de Neppi. | Un panel de control para supervisar el rendimiento del motor de scoring, gestionar casos excepcionales y monitorear los KPIs de la plataforma. |

## **4\. Requisitos Funcionales y User Stories**

### **Epic 1: Plataforma y Autenticación Multi-Rol**

* **User Story:** Como usuario (de cualquier tipo), quiero poder registrarme e iniciar sesión de forma segura con mi correo y contraseña para acceder a mi portal correspondiente.  
* **User Story:** Como administrador de mi empresa (sea comercio o comprador), quiero poder invitar a otros miembros de mi equipo por email y asignarles roles específicos (ej. Operador, Financiero) para delegar tareas de forma segura.  
* **Features:**  
  * Sistema de autenticación con NextAuth.js.  
  * Soporte para roles: NEPPI\_ADMIN, MERCHANT\_ADMIN, MERCHANT\_OPERATOR, MERCHANT\_VIEWER, CUSTOMER\_ADMIN, CUSTOMER\_FINANCE, CUSTOMER\_BUYER.  
  * Middleware para restringir el acceso a rutas y funcionalidades según el rol.  
  * Flujo de "Olvidé mi contraseña".

### **Epic 2: Onboarding Automatizado del Comprador (Flujo Clave)**

* **User Story:** Como nuevo comprador, quiero un formulario claro para registrar mi empresa y subir los documentos requeridos (RIF, declaraciones de IVA, etc.) para solicitar mi línea de crédito.  
* **User Story:** Como comprador, quiero recibir una decisión sobre mi solicitud de crédito de forma casi instantánea para poder empezar a comprar lo antes posible.  
* **Features:**  
  * Formulario de onboarding de varios pasos.  
  * Componente para la carga segura de múltiples archivos a Supabase Storage.  
  * Integración con la API externa del motor de scoring.  
  * Lógica de negocio para asignar automáticamente un Nivel y un Límite de Crédito basado en la respuesta del scoring.  
  * Notificación por email al comprador sobre la aprobación y activación de su cuenta.  
  * Dashboard del comprador donde se visualiza su Nivel y límite disponible.

### **Epic 3: Ciclo de Compra y Gestión de Cartera**

* **User Story:** Como operador de un comercio (MERCHANT\_OPERATOR), quiero poder registrar una nueva venta a un cliente verificado por Neppi de forma rápida, ingresando solo el monto de la compra.  
* **User Story:** Como sistema, debo validar que el comprador tenga crédito disponible antes de procesar una nueva compra y actualizar su límite restante.  
* **User Story:** Como comprador (CUSTOMER\_USER), quiero ver un historial detallado de todas mis compras y el plan de pagos (cuotas) de cada una.  
* **Features:**  
  * Formulario de "Nueva Venta" en el portal del comercio.  
  * API para registrar compras, validar crédito y generar el plan de pagos (inicial \+ 3 cuotas).  
  * Vistas de historial de transacciones para todos los roles relevantes.

### **Epic 4: Ciclo Financiero (Pagos y Liquidaciones)**

* **User Story:** Como usuario financiero de un comprador (CUSTOMER\_FINANCE), quiero poder registrar los pagos de nuestras cuotas y ver un historial de pagos realizados.  
* **User Story:** Como administrador de un comercio (MERCHANT\_ADMIN), quiero ver un dashboard con las liquidaciones que Neppi me ha pagado y las que están pendientes por pagar.  
* **Features:**  
  * API y UI para el registro de pagos de cuotas.  
  * Jobs recurrentes para la gestión de la mora (marcar cuotas como OVERDUE).  
  * Sistema de notificaciones de cobranza.  
  * Lógica de negocio para calcular y gestionar las liquidaciones a los comercios.

## **5\. Flujo de Usuario Clave: Solicitud de Línea de Crédito**

Este es el proceso central que define la experiencia del comprador:

1. **Registro Inicial**: Un usuario registra su empresa en el portal de Neppi.  
2. **Completar Perfil**: Rellena datos básicos del negocio (Razón Social, RIF, etc.).  
3. **Carga de Documentos**: Sube los documentos requeridos (RIF, 3x IVA, constitutivo, etc.).  
4. **Llamada al Motor de Scoring**: El backend de Neppi envía la información a la API de scoring externa.  
5. **Respuesta y Asignación**: La API de scoring devuelve el monto máximo de la línea de crédito.  
6. **Traducción a Nivel**: El sistema Neppi traduce el monto a un Nivel (Bronce, Plata, etc.) y establece las condiciones (ej. % de inicial).  
7. **Activación y Notificación**: La línea de crédito se activa instantáneamente y el usuario es notificado.

## **6\. Requisitos No Funcionales**

| Categoría | Requisito |
| :---- | :---- |
| **Rendimiento** | La aplicación debe cargar en menos de 3 segundos. Las interacciones de la UI deben ser fluidas y sin demoras perceptibles. |
| **Seguridad** | Comunicación sobre HTTPS. Contraseñas hasheadas (bcrypt). Protección contra XSS y CSRF. Uso estricto de variables de entorno para secretos. Row Level Security (RLS) en Supabase para aislamiento de datos. Autenticación por API Key para consumo externo. |
| **Escalabilidad** | La arquitectura de Monolito Modular debe permitir añadir nuevas funcionalidades sin degradar el rendimiento. La base de datos en PostgreSQL soporta el crecimiento. |
| **Usabilidad (UI/UX)** | Interfaz moderna, limpia e intuitiva inspirada en la estética de FinTechs como Nu, con una paleta de colores dominada por el morado. Completamente responsive (móvil, tablet, escritorio). |
| **Apificación** | Los endpoints de los módulos principales deben diseñarse desde el inicio para poder ser consumidos por aplicaciones externas (apps móviles, ERPs de clientes) de forma segura. |

## **7\. Métricas de Éxito (KPIs)**

* **Adquisición:**  
  * Nº de nuevos compradores que completan la solicitud de crédito por semana.  
  * Nº de nuevos comercios afiliados por mes.  
* **Activación:**  
  * **Tasa de Aprobación de Crédito:** % de solicitudes que son aprobadas por el scoring.  
  * **Tasa de Primera Compra:** % de compradores aprobados que realizan su primera compra en los primeros 15 días.  
* **Retención:**  
  * **Tasa de Compra Recurrente:** % de compradores que realizan más de una compra al mes.  
  * **Tasa de Churn:** % de comercios o compradores que abandonan la plataforma.  
* **Salud de la Cartera:**  
  * **Volumen Total Procesado (TPV):** Monto total de las compras financiadas.  
  * **Tasa de Mora a 30 días:** % de la cartera con al menos una cuota vencida por más de 30 días.

## **8\. Elementos Fuera del Alcance (Para v1.0)**

* Aplicación móvil nativa.  
* Integración directa con pasarelas de pago para el cobro automático de cuotas.  
* Reportes analíticos avanzados y personalizables.  
* Soporte para múltiples monedas o internacionalización.  
* Un sistema de mensajería o chat interno.

## **9\. Apéndice: Stack Tecnológico**

* **Framework:** Next.js (App Router)  
* **Lenguaje:** TypeScript  
* **Base de Datos:** PostgreSQL (en Supabase)  
* **ORM:** Prisma  
* **Autenticación:** NextAuth.js  
* **Librería UI:** Shadcn/ui  
* **Visualización de Datos:** Recharts  
* **Gestión de Estado:** Zustand  
* **Validación:** Zod  
* **Almacenamiento:** Supabase Storage
* **hacer la app una progrevie web app**: PWA
* **Gestor de formularios**: Libreria react-hook-form 