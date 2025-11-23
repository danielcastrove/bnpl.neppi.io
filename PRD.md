# **Documento de Requisitos de Producto (PRD) \- Neppi v1.0 (MVP)**

* **Producto:** Neppi \- Plataforma BNPL B2B (SaaS)  
* **Versión:** 1.0 (MVP)  
* **Fecha:** 27 de octubre de 2025  
* **Autor:** Asesor y Mentor Estratégico (en colaboración con el CEO de Neppi)  
* **Estado:** Final

1. ## **Introducción y Visión del Producto**

Neppi es una plataforma FinTech de compra ahora y paga después B2B (SaaS BNPL B2b) diseñada para revolucionar el crédito comercial en el mercado B2B. La visión es convertirse en la herramienta de financiamiento de pago en cuotas predilecta para las PYMEs, permitiéndoles aumentar sus ventas al ofrecer líneas de crédito instantáneas y flexibles a sus clientes empresariales, sin asumir el riesgo de crédito ni la carga operativa de la cobranza.

El núcleo del producto es un sistema que asigna **líneas de crédito rotativas** a empresas compradoras de manera **automatizada**, utilizando un motor de scoring externo y un sistema de **gamificación por niveles** que recompensa el buen comportamiento de pago.

### **1.1. Visión del Producto**

Neppi se convertirá en la plataforma líder de financiamiento B2B en América Latina, actuando como el motor de crecimiento para las PYMES al eliminar las barreras de acceso al capital de trabajo.

### **1.2. El Problema**

Las PYMES Vendedoras (Comercios) necesitan ofrecer crédito para competir, pero esto impacta su flujo de caja y las expone a un alto riesgo de impago y carga administrativa. Las PYMES Compradoras (Clientes) necesitan financiamiento instantáneo para adquirir insumos, pero los bancos son lentos, burocráticos e inaccesibles, lo que limita su capacidad de crecimiento y gestión de inventario.

### **13\. La Oportunidad**

Existe una clara oportunidad para una solución tecnológica que actúe como un intermediario de confianza, resolviendo los problemas de ambas partes:

* **Provee liquidez inmediata** al vendedor gracias a el pago de una inicial y luego 3 cuotas cada 15 días.  
* **Otorga financiamiento instantáneo** y flexible al comprador gracias al pago en cuotas.  
* **Automatiza y centraliza** todo el proceso de análisis de riesgo y cobranza, haciéndolo eficiente y escalable.

### **1.4. La Solución (Producto)**

Una plataforma SaaS (PWA) de compra ahora y paga después B2B que actúa como intermediario de confianza. Neppi asigna líneas de crédito rotativas a los Compradores (previo análisis de scoring y aprobación). Los Vendedores afiliados venden a estos Compradores, reciben sus pagos estructurados (inicial \+ 3 cuotas) por parte del comprador y Neppi gestiona la cobranza.

### **1.5. Objetivo del MVP**

Lanzar una plataforma funcional en 8 semanas **que permita Validar el ciclo completo de crédito** (Solicitud, Aprobación, Compra, Cobranza y Liquidación de comisiones) con un grupo controlado de Vendedores y Compradores en Venezuela. Este MVP utilizará un enfoque "Mago de Oz" para la aprobación de créditos y la conciliación de pagos, permitiéndonos como objetivos validar el modelo de negocio y el riesgo antes de la automatización total, **también nos permitirá recopilar datos reales** para iterar sobre el producto y el motor de scoring 

## **2\. Perfiles de Usuario (Personas)**

Este MVP se centra en tres roles principales de administración, además de sus contrapartes "Extra" para delegación de tareas.

**| Rol | Persona | Objetivo Principal |**  
| NEPPI\_ADMIN | "Roberto, Supervisor de Riesgos" | Supervisar la operación, gestionar el riesgo, aprobar solicitudes y asegurar la salud de la cartera. |  
| MERCHANT\_ADMIN | "Ana, Dueña de Comercio" | Vender más ofreciendo crédito Neppi sin asumir riesgo ni complicaciones, y gestionar sus ventas y usuarios. |  
| CUSTOMER\_ADMIN | "Carlos, Gerente de Compras" | Adquirir insumos para su empresa de forma ágil sin descapitalizarse, gestionando su línea de crédito y sus pagos. |  
| NEPPI_EXTRA | Puede ser un Administrador del Sistema o Agente de Cobranzas | es dinámico y se asignan los módulos del sistema que puede usar en la gestión de usuarios de NEPPI_ADMIN.
| MERCHANT\_EXTRA | Puede ser un Supervisor o Cajero | es dinámico y se asignan los módulos del sistema que puede usar en la gestión de usuarios del vendedor.  
| CUSTOMER\_EXTRA | Puede ser el departamento de Cuentas por Pagar o Compras | es dinámico y se asignan los módulos del sistema que puede usar en la gestión de usuarios del comprador.

## 

## **3\. Stack Tecnológico y Principios Clave**

Todo el desarrollo del MVP se adherirá a las siguientes especificaciones técnicas:

* **Framework:** Next.js 14+ (App Router).  
* **Lenguaje:** TypeScript (uso estricto).  
* **Base de Datos:** PostgreSQL (en Supabase).  
* **ORM:** Prisma.  
* **Autenticación:** NextAuth.js (v5+).  
* **Librería UI:** Shadcn/ui.  
* **Gráficos:** Recharts.  
* **Gestión de Estado:** Zustand.  
* **Validación:** Zod (Frontend y Backend).  
* **Formularios:** React-Hook-Form.  
* **Almacenamiento:** Supabase Storage (para documentos KYB/KYC).  
* **Entorno:** Progressive Web App (PWA).  
* **Seguridad:** Habilitar Row Level Security (RLS) en Supabase desde el inicio. Todo acceso a datos debe ser multi-tenant (filtrado por merchant\_id, customer\_id o rol).  
* **Diseño:** Arquitectura de Monolito Modular, organizado por dominios de negocio (auth, onboarding, credit, purchases, collections, payouts).  
* **APIs:** El diseño debe ser "API-first" para facilitar el consumo futuro por apps móviles o ERPs de clientes (requerirá autenticación por API Key).  
* **Control de Acceso (RBAC):** Implementar middleware para proteger rutas de la API y lógicas en el frontend basadas en el rol del usuario.  
* **Multimoneda:** El sistema manejará USD y Bs.. Los montos se guardarán en ambas monedas. Se debe crear una tabla parámetros con la tasa\_bcv, que se actualizará vía un **CRON JOB** (scraping a bcv.org.ve). El sistema maneja las monedas USD (Dólares Americanos) y Bs. (Bolívares). Los montos se reflejarán principalmente en USD, y para reflejarse en Bs. se multiplicará por la tasa de cambio oficial del BCV (banco central de Venezuela). las ventas deben guardarse automáticamente en ambas monedas. Debe haber una tabla en la BD llamada parámetros donde colocaremos como columna tasa\_bcv, esta tasa bcv se obtendrá de un cron job que hará u Scraping a la página del BCV: [https://www.bcv.org.ve/](https://www.bcv.org.ve/)  
* **Cuotas Vencidas:** Implementar la Lógica para marcar cuotas y créditos como "vencidos". Se debe cobrar penalidad por mora.  
* **Actualizar estatus cuota:** Implementar la lógica para que un pago actualice el estado de la installment y recalcule el available\_credit del customer.  
* **Venta:** En la venta el comercio debe meter el dato monto de la factura, y allí se saca la conversión de la inicial a pagar según el nivel del comprador, las 3 cuotas y del monto no financiado (que sería el monto restante si la factura supera la línea de crédito), por lo que el monto a pagar al comercio seria la inicial \+ el monto no financiado. El monto a financiar sería el monto de las 3 cuotas. El monto de la comisión que se cobrara al comercio sería un % de la venta que es inicial más las 3 cuotas.  
* **Modelo de Negocio y Gamificación (Lógica Clave):**

\- Líneas de Crédito por Niveles: Los compradores se clasifican en niveles. La lógica de negocio debe implementar esta estructura:  
\- Nivel 1 (Bronce): Límite $300, Inicial 50%.  
\- Nivel 2 (Plata): Límite $750, Inicial 40%.  
\- Nivel 3 (Oro): Límite $1,500, Inicial 30%.  
\- Nivel 4 (Platino): Límite $3,000, Inicial 20%.  
\- Esquema de Pago Fijo: Cada compra se estructura en 4 pagos sin intereses: una cuota inicial (cuyo % depende del nivel del comprador) y 3 cuotas iguales sin intereses cada 15 días por el monto restante, si es rubro de alimentos o restaurant se paga cada 7 días. Si el comprador se retrasa en el pago añadiremos una tasa de penalidad por mora.
\- La compra mínima en los comercios va a ser de 30 USD.
\- La multa por mora es de 5 USD. Si el usuario cae en mora la línea de compra se inactiva hasta que pague la cuota atrasada y las multas.


## **4\. Flujos de Usuario Clave (MVP)**

### **Flujo 1: Onboarding y Aprobación de Comprador (Mago de Oz)**

1. **Registro:** Un nuevo Comprador (CUSTOMER\_ADMIN) se registra en la plataforma (email, contraseña, Razón Social, RIF, teléfono Whatsapp, teléfono empresa, etc).  
2. **Onboarding:** Inicia sesión y en la versión inicial sale un modal dialog que le pregunta si desea solicitar la línea de compra o Ir al Dashboard y es dirigido a un formulario multi-paso donde carga datos de la empresa (datos persona de compras, datos socio, datos persona contacto, etc.) y sube los documentos requeridos (RIF, documento constitutivo, CI socio, ref. bancaria, 3x decl. IVA, Documento para validar dirección).  
3. **Estado "En Revisión":** Al completar, la solicitud (credit\_line\_applications) se marca como "En Revisión".  
4. **Llamada a Scoring (Backend):** El backend empaqueta la data y llama a la API del motor de scoring externo. La respuesta (monto límite sugerido, nro. scoring, estatus, etc.) se almacena internamente.  
5. **Revisión Manual (Neppi Admin):** Un NEPPI\_ADMIN ve la solicitud en su panel. Revisa los documentos y la *recomendación* del scoring.  
6. **Aprobación Manual:** El NEPPI\_ADMIN toma la decisión final. Ingresa manually el credit\_level (Nivel), credit\_limit (Límite), credit\_inicial (%), es decir da un Nivel (Bronce, Plata, etc.), y luego cambia el estatus a "Aprobada" o "Rechazada". Esto actualiza el perfil del customer.  
7. **Activación:** Si es "Aprobada", la línea de crédito del Comprador se activa y recibe una notificación por email.

### **Flujo 2: Onboarding de Comercio (Mago de Oz)**

1. **Registro:** Un nuevo Vendedor (MERCHANT\_ADMIN) se registra.  
2. **Onboarding:** Completa un formulario multi-paso con datos del comercio (email, contraseña, Razón Social, RIF, teléfono Whatsapp, teléfono empresa, etc) y algunas preguntas. En un principio el registro queda hasta aquí para que el administrador de Neppi obtenga leads. Luego se aprobarán y se mandara un link para registro ampliado de información y de documentos (ej. RIF), el registro ampliado se hará dentro del Panel para Comenzar a Vender.  
3. **Estado "En Revisión":** La solicitud se marca como "En Revisión".  
4. **Revisión Manual (Neppi Admin):** Un NEPPI\_ADMIN ve la solicitud en su panel de "Solicitudes de Comercios" y la aprueba o rechaza manualmente.  
5. **Activación:** Si es "Aprobada", el Vendedor es notificado y puede empezar a vender.

### **Flujo 3: Ciclo de Compra (Venta)**

1. **Inicio de Venta:** Un MERCHANT\_ADMIN o MERCHANT\_EXTRA inicia una "Nueva Venta".  
2. **Selección de Cliente:** Busca por el rif y selecciona a un Comprador (Cliente) aprobado por Neppi. El sistema muestra el Nivel y Crédito Disponible del cliente.  
3. **Ingreso de Monto:** El Vendedor ingresa el "Monto Total de la Factura".  
4. **Cálculo del Sistema:** El sistema valida si el available\_credit del cliente es suficiente.  
   * Calcula la **Cuota Inicial** (según el % del Nivel del cliente).  
   * Calcula el **Monto a Financiar** (Monto Factura \- Cuota Inicial).  
   * **Caso 1 (Crédito Suficiente):** Si Monto a Financiar \<= available\_credit, el sistema divide el Monto a Financiar en 3 cuotas quincenales iguales. El "Monto No Financiado" es $0.  
   * **Caso 2 (Crédito Insuficiente):** Si Monto a Financiar \> available\_credit, el sistema financia solo el available\_credit (dividido en 3 cuotas). La diferencia se suma como "Monto No Financiado".  
5. **Resumen de Venta:**   
   * **El sistema muestra el resumen primero al comprador:** el comprador debe escanear el qr del comercio donde estará la compra que va a realizar, primero elije que porcentaje de inicial va a querer (mientas más nivel tengas más opciones de porcentajes tienes ya que si tu nivel es menor obtendrás menos % de inicial, los % van a depender del nivel y te saldrán los % de tu nivel y de nivel inferiores), luego le sale el desglose de la compra y cuotas. Si el comprador no tiene la aplicación le indica al vendedor hacer la validación por Whatsapp donde se enviará un token por su clave de compra de 6 dígitos previamente configurada, este token o clave se valida, luego el vendedor le dice que % de iniciales puede elegir y sigue adelante aquí el desglose:  
   * Total Factura: $X  
   * Monto a Pagar Hoy (Inicial \+ Monto No Financiado): $Y  
   * Monto Financiado (3 cuotas de $Z): $W

   * **El sistema muestra el resumen al vendedor:** luego que el comprador acepta le indica al vendedor que prosiga en el paso a paso de la venta y le sale el desglose de la venta ya con el % de inicial que selecciono el comprador  
   * Total Factura: $X  
   * Monto a Pagar Hoy (Inicial \+ Monto No Financiado): $Y  
   * Monto Financiado (3 cuotas de $Z): $W  
6. **Confirmación:** El Vendedor confirma la venta. (En el MVP, la aceptación del comprador puede ser en caliente que seria desde el punto de venta con qr,whatsapp token y clave de compra, o manejarse con un estado "Por Aceptar" en el portal del cliente, este último para situaciones más de compras de oficina).  
7. **Actualización:** Se crea un registro en purchases y sus installments. El available\_credit del customer se reduce por el Monto Financiado.

### **Flujo 4: Ciclo de Pago y Conciliación (Manual)**

1. **Registro de Pago (Cliente):** El CUSTOMER\_ADMIN o CUSTOMER\_EXTRA va a su módulo de "Gestionar Cuotas".  
2. Selecciona la cuota (o cuotas) a pagar.  
3. Rellena un formulario de pago manual: banco, fecha, nro. de referencia y **adjunta el comprobante de pago** (a la cuenta del Vendedor).  
4. La cuota (installment) cambia su estado a "En Conciliación".  
5. **Conciliación (Vendedor):** El MERCHANT\_ADMIN o MERCHANT\_EXTRA ve el pago pendiente en su panel de "Cuentas por Cobrar" o "Conciliación".  
6. Revisa el comprobante adjunto y verifica *manualmente* en su cuenta bancaria.  
7. Si el pago es correcto, hace clic en "Confirmar/Conciliar Pago".  
8. **Actualización del Sistema:**  
   * El estado de la installment cambia a "Pagada".  
   * Se crea un registro en payments.  
   * El available\_credit del customer se incrementa (restituye) por el monto de la cuota pagada.  
   * *Nota:* El Vendedor también debe tener la capacidad de registrar un pago en nombre del cliente si este le paga por otra vía.

## **5\. Módulos Detallados del MVP**

### **Módulo 0: Plataforma y Autenticación (Global)**

* **0.1. Landing/Home Page:** Página de marketing principal.  
* **0.2. Registro de Comprador:** Formulario de registro (Email, Password, Razón Social, RIF). Inicia el Flujo 1\.  
* **0.3. Registro de Vendedor:** Formulario de registro (Email, Password, Razón Social, RIF). Inicia el Flujo 2\.  
* **0.4. Inicio de Sesión:** Formulario de login (Email, Password).  
* **0.5. Olvidé mi Contraseña:** Flujo estándar de reseteo de contraseña por email.  
* **0.6. Middleware de Roles (RBAC):** Middleware de Next.js que protege todas las rutas del dashboard (/app) basado en la sesión de NextAuth.js y el rol del usuario (tipouser). Redirige al dashboard correspondiente (Neppi, Merchant, Customer).

### **Módulo 1: Portal NEPPI\_ADMIN (Back-Office)**

* **1.1. Dashboard Principal:** Vista con KPIs clave: TPV, \# Usuarios (total, merch, cust), \# Transacciones, Cartera Total, Cartera en Mora, Comisiones Ganadas.  
* **1.2. Gestión de Solicitudes (Compradores):**  
  * Vista de tabla de credit\_line\_applications.  
  * Filtros (En Revisión, Aprobada, Rechazada).  
  * Vista de Detalle: Ver todos los datos de la solicitud, un visor para los documentos cargados (Supabase Storage), y los campos de la respuesta de la API de Scoring.  
  * Acciones (Formulario de Aprobación): Inputs para que el Admin ingrese/confirme credit\_level, credit\_limit, credit\_inicial y cambie el status\_line\_credit.  
* **1.3. Gestión de Solicitudes (Vendedores):**  
  * Vista de tabla de merchants con estatus "PENDING".  
  * Vista de Detalle: Ver datos y documentos.  
  * Acciones: Botones para "Aprobar" o "Rechazar" (cambia merchants.status).  
* **1.4. Gestión de Cartera (Compras):**  
  * Vista de tabla de *todas* las purchases del sistema.  
  * Ver detalle: installments asociadas, estados de pago.  
  * Filtros (por Comprador, Vendedor, Estatus).  
  * Exportación: Botones para exportar vistas a Excel y PDF.  
* **1.5. Gestión de Mora:**  
  * Vista de tabla de *todas* las installments con estado "Vencida". (Un **CRON JOB** debe marcar las cuotas como vencidas si due\_date \< hoy Y status \!= "Pagada").  
  * Acciones (Manuales para MVP): Botones "Contactar" (abre mailto: o whatsapp: o SMS).  
  * Un **CRON JOB** debe avisar al comprador 5,3,1 día antes mismo día, día después, y 3  días después del vencimiento de la cuota vía email, WhatsApp y/o SMS.  
* **1.6. Gestión de Comisiones (Cobrar a Vendedores):**  
  * Vista de Cuentas por Cobrar de Neppi. Agrupado por Vendedor.  
  * (Un **CRON JOB** debe calcular las comisiones por ventas cerradas diariamente y sumarlas al saldo deudor del Vendedor).  
  * Acción: "Registrar Pago de Comisión". Formulario para que el Admin concilie manualmente un pago recibido del Vendedor (similar al Flujo 4). Puede pagar un día varios días o el total a pagar.  
  * Notas:  aquí se hace Lógica de negocio para calcular y gestionar lo que los comercios deben pagar a Neppi, cada día se hace un cierre, se calculan las ventas y se saca el porcentaje de ganancia para Neppi, esto se ve en modulo para el vendedor y para Neppi Admin donde pueden registrar el pago de las comisiones de los vendedores.  Aquí veremos un datagrid por vendedor donde vemos Comisiones pagadas y por pagar y luego al hacer clic en un botón ver más vemos los cierres diarios de ventas por mes seleccionado con estatus pagado o sin pagar.

* **1.7. Gestión de Usuarios (CRUD):**  
  * CRUD completo para users. Asignar roles (tipouser).  
* **1.8. Gestión de Comercios (CRUD):**  
  * CRUD completo para merchants. Existen proveedores que son agentes de retención de IVA, ISLR y Municipal.  
* **1.9. Gestión de Compradores (CRUD):**  
  * CRUD completo para customers. Incluye editar campos de línea de crédito. Existen compradores que son agentes de retención de IVA, ISLR y Municipal y les retienen a los proveedores al comprar..  
* **1.10. Configuración:**  
  * Perfil: Editar datos del Admin.  
  * Seguridad: Cambiar contraseña.  
  * Parámetros: (CRUD) Gestionar Niveles (level), (CRUD) Gestionar Módulos (modulo), ver Tasa BCV (parametros).

### **Módulo 2: Portal CUSTOMER (Comprador)**

* **2.1. Dashboard Principal:** Vista con KPIs: Nivel asignado, Límite de Crédito Total, Crédito Disponible, Crédito Usado. Total comprado Mes. Gráfico (Recharts) de uso de crédito.  
* **2.2. Onboarding (Post-Registro):** El formulario multi-paso (Flujo 1\) si el status\_line\_credit es "Pendiente".  
* **2.3. Mis Compras:**  
  * Vista de tabla de *sus* purchases.  
  * (Si aplica) Pestaña/Filtro para "Compras por Aceptar" (del Flujo 3).  
  * Vista de Detalle: Ver las installments de una compra, sus fechas y estados.  
* **2.4. Gestión de Cuotas (Pagar):**  
  * Vista de tabla de *todas sus* installments.  
  * Filtros (Pendientes, Pagadas, En Conciliación, Vencidas).  
  * Acción: "Pagar Cuota". Abre el formulario de registro de pago manual (Flujo 4).  
* **2.5. Ecosistema (Gamificación):**  
  * Vista simple que muestra su Nivel actual y su "Puntaje Neppi" (Nro. Scoring). (Logros y subida de nivel son v2).  
* **2.6. Buscar Proveedores:**  
  * Vista de galería/lista de merchants aprobados en Neppi.  
  * Filtro por Rubro.  
  * Ficha de Comercio con info y botones de contacto (email/WA).  
  * Listado de proveedores que ha comprado.  
* **2.7. Gestión de Usuarios (Extras):**  
  * CRUD para users vinculados a su customer\_id (rol CUSTOMER\_EXTRA).  
* **2.8. Gestión de Permisos (Roles):**  
  * Interfaz para asignar modulos (leídos de la tabla modulo) a sus usuarios CUSTOMER\_EXTRA. (Se crea/elimina registros en la tabla roles).  
* **2.9. Configuración:**  
  * Perfil: Editar datos del usuario (CUSTOMER\_ADMIN o usuario CUSTOMER\_EXTRA logueado) y datos de la empresa (customers, solo puede editarla CUSTOMER\_ADMIN y solo puede modificar algunos datos).  
  * Seguridad: Cambiar contraseña.

### **Módulo 3: Portal MERCHANT (Vendedor)**

* **3.1. Dashboard Principal:** Vista con KPIs: Ventas Totales Mes (TPV), Ventas Hoy, Ticket promedio, Cuentas por Cobrar (Cuotas pendientes de clientes), Comisiones por Pagar a Neppi.  
* **3.2. Onboarding (Post-Registro):** El formulario multi-paso (Flujo 2\) si el status es "PENDING".  
* **3.3. Nueva Venta:**  
  * El formulario del Flujo 3\.  
  * Búsqueda de Clientes (autocompletar por RIF o Razón Social).  
  * Input para "Monto Factura".  
  * Vista de resumen de cálculo (Inicial, Cuotas, No Financiado).  
  * Botón "Confirmar Venta".  
* **3.4. Gestión de Ventas (Cuentas por Cobrar):**  
  * Vista de tabla de *sus* purchases. Tiene que ver ventas aceptadas y por aceptar por pare del comprador.  
  * Vista de Detalle: Ver las installments de una venta, sus fechas y estados.  
* **3.5. Conciliación de Pagos:**  
  * Vista de tabla de installments con estado "En Conciliación" (Flujo 4).  
  * Acción: "Revisar Pago". Modal que muestra los datos del pago y el comprobante adjunto.  
  * Botones "Confirmar Pago" (cambia estado a "Pagada") y "Rechazar Pago" (revierte a "Pendiente").  
  * Acción (Alternativa): "Registrar Pago Manual". Formulario para que el Vendedor registre un pago recibido por otra vía.  
* **3.6. Gestión de Clientes:**  
  * Vista de tabla de los customers que le han comprado.  
  * Botones de contacto (email/WA).  
* **3.7. Mis Comisiones (Pagar a Neppi):**  
  * Vista de su saldo deudor de comisiones con Neppi.  
  * Historial de pagos de comisiones. Aquí veremos un donde vemos Comisiones pagadas y por pagar de los cierres diarios de ventas por mes seleccionado con estatus pagado o sin pagar. Vemos un total arriba de Comisiones Pagadas y Comisiones por pagar Mes, Comisiones Totales por pagar 

  * Acción: "Registrar Pago de Comisión". Formulario de pago manual (subir voucher) para que Neppi Admin concilie. Puede pagar un día varios días o el total a pagar.  
* **3.8. Gestión de Usuarios (Extras):**  
  * CRUD para users vinculados a su merchant\_id (rol MERCHANT\_EXTRA).  
* **3.9. Gestión de Sucursales y Cajas:**  
  * CRUD para Sucursales (vinculadas al merchant\_id).  
  * CRUD para Cajas (vinculadas a una Sucursal).  
  * Interfaz para asignar usuarios MERCHANT\_EXTRA a Sucursales y/o Cajas.  
* **3.10. Gestión de Permisos (Roles):**  
  * Interfaz para asignar modulos a sus usuarios MERCHANT\_EXTRA. (Se crea/elimina registros en la tabla roles).  
* **3.11. Configuración:**  
  * Perfil: Editar datos del usuario (MERCHANT\_ADMIN o usuario MERCHANT \_EXTRA logueado) y datos de la empresa (merchants, solo puede editarla MERCHANT\_ADMIN y solo puede modificar algunos datos).  
  * Seguridad: Cambiar contraseña.

## **6\. Modelo de Datos (Esquema BD v1.0)**

* **users** (Tabla auth.users de Supabase)  
  * id (uuid, PK) 
  * name (varchar)
  * last_name (varchar)
  * phone_number (varchar en formato 584265207594)
  * email  
  * password (hash)  
  * tipouser (Enum: NEPPI\_ADMIN, NEPPI\_EXTRA, MERCHANT\_ADMIN, MERCHANT\_EXTRA, CUSTOMER\_ADMIN, CUSTOMER\_EXTRA)  
  * merchant\_id (fk a merchants, nullable)  
  * customer\_id (fk a customers, nullable)  
  * sucursal\_id (fk a sucursales, nullable)  
  * terminal\_id (fk a terminal, nullable)
  *	status (Enum: ACTIIVE, PAUSED, INACTIVED, SUSPENDED)
  *	is_actived (boolean)
  *	last_login (timestamp without time zone)
  *	ip_created
  *	created_at, 
  *	updated_at
  * ...otros campos de auth como (deben incluirse): nombre, apellido, telefono_celular, tipo_doc_identidad(J, V, E, P), nro_doc_identidad, procedencia_de_registro (Sitio_Web, App_Web, Admin_Dashboard, App_Movil, Api_Rest_Neppi, Api_Rest_Aliado), fecha_registro, ip_registro, fecha_eliminacion, ip_eliminacion, is_acepta_terminos, fecha_acepta_terminos, ip_acepta_terminos, is_acepta_boletin, fecha_acepta_boletin, ip_acepta_boletin, pais (Venezuela), ciudad (Caracas, Valencia, Barquisimeto), is_neppi_user (boolean)  
* **merchants** (Perfil del Vendedor)  
  * id (uuid, PK)  
  * user\_id (fk a users, MERCHANT\_ADMIN)  
  * name (Razón Social)  
  * rif (único)  
  * status (Enum: PENDING, APPROVED, REJECTED, PAUSED, CANCELED, INACTIVE)  
  * bank\_account\_info
  *	bank_account_info (jsonb)
  *	socios_info (jsonb)
  *	persona_contacto_info (jsonb)
  *	representante_legal_info (jsonb)
  * commission\_id (fk commissions)  
  * commission\_rate (Decimal, ej. 5% \= 0.05  
  * nro_cuotas_fijas (enum: ej. 3)
  * frecuencia_cuotas (Enum: QUINCENAL para comercio normal, SEMANAL comercio rubro alimentos)  
  * categories_id (fk categories
  * documents (jsonb, array de {fileName, url_supabase})
  *	created_at, 
  *	updated_at
  * ...otros campos de perfil tales como (deben incluirse):
  - Onboarding Lead de Proveedor: Nombre Empresa, tipo_doc_identidad(J, V, E, P), RIF (nro documento identidad), Direccion Fiscal, Fecha Constitucion, Telefono empresa, Telefono celular con Whatsapp, Email, Nombre Persona Contacto, Apellido Persona Contacto, Telefono celular con Whatsapp personna contacto, Cargo en la empresa, Urbanizacion, Ciudad, Estado, País, Codigo postal, Categories (Alimentos y Bebidas, Ferreteria y Construcción, Farmacia, Autopartes, Agricola, Tecnología, Servicios, Software, Ropa, Zapatos, Hogar y Muebles, Perfumes, Relojes, Joyas y Bisutería, Arte, Papelería y Mercería, Deportes y Fitness, Estética y Belleza, Licores, Otro), Que vendes (Productos, servicios, Productos y Servicios), Tipo de Venta (Mayor, Detal, Mayor y Detal), figura legal (Persona Juridica, Emprendedor con firma personal, Emprendedor solo con RIF), Tipo Empresa (Fabricante, Productor, Distribuidora, Mayorista, Comercio, Restaurant, Supermercado, Abasto, Panaderia, Farmacia) Descripción de lo que vendes (descripcion_ventas), has vendido en cuotas antes (si, no), actualmente ofeces financiamiento (si, no), sitio_web, is_agente_retencion, porcent_retencion_islr, porcent_retencion_iva, porcent_retencion_municipio, monto_ingresos_promedio_onboarding, monto_egresos_promedio_onboarding, fecha_registro, ip_registro, fecha_eliminacion, ip_eliminacion, is_acepta_terminos, fecha_acepta_terminos, ip_acepta_terminos, is_acepta_boletin, fecha_acepta_boletin, ip_acepta_boletin, pais (Venezuela), ciudad (Caracas, Valencia, Barquisimeto), representantes_legal_empresa (array), socios_empresa (array), personas_contacto_empresa (array), bancos_empresa(array), is_acepta_declaracion_jurada` (boolean), `fecha_declaracion_jurada`, `ip_declaracion_jurada`, `ha_recibido_financiamiento_antes` (ENUM: Si, de mi Proveedor | Si de un Banco | Si de un Prestamista, No)), `monto_utilidad_promedio_onboarding` (Decimal(12, 2))..
  -	El formulario de solicitud de proveedor (el que se hace de segundo dentro del dashboard) debe pedir los siguientes documentos: Copia RIF, documento constitutivo empresa, cédula de identidad de un socio, documento con dirección o contrato de alquiler.
  
* **customers** (Perfil del Comprador)  
  * id (uuid, PK)  
  * user\_id (fk a users, CUSTOMER\_ADMIN)  
  * name (Razón Social)  
  * rif (único)  
  * level\_id (fk a level)  
  * credit\_limit (Decimal, Límite total)  
  * available\_credit (Decimal, Límite disponible)  
  * credit\_inicial (Decimal, % de inicial)
  *	scoring_response (jsonb, respuesta de la API externa)  
  * nro\_credit\_scoring (String)  
  * status\_scoring (String, indica si el scoring aprueba o rechaza)  
  * status\_line\_credit (Enum: PENDING, IN\_REVIEW, APPROVED, REJECTED, PAUSED, CANCELED)
  *	status (Enum: PENDING, APPROVED, REJECTED, PAUSED, CANCELED, INACTIVE)  
  * categories_id (fk categories)
  * documents (jsonb, array de {fileName, url_supabase})
  *	bank_account_info (jsonb)
  *	socios_info (jsonb)
  *	persona_contacto_info (jsonb)
  *	representante_legal_info (jsonb) 
  * created_at, 
  *	updated_at
  * ○	...otros campos de perfil tales como (deben incluirse):
- Onboarding Lead de Comprador: Nombre Empresa, tipo_doc_identidad(J, V, E, P), RIF (nro documento identidad), Direccion Fiscal, Fecha Constitucion, Telefono empresa, Telefonno celular con Whatsapp, Email, Nombre Persona Contacto, Apellido Persona Contacto, Telefono celular con Whatsapp, Cargo en la empresa, Urbanizacion, Ciudad, Estado, Codigo postal, Categories (Alimentos y Bebidas, Ferreteria y Construcción, Farmacia, Autopartes, Agricola, Tecnología, Servicios, Software, Ropa, Zapatos, Hogar y Muebles, Perfumes, Relojes, Joyas y Bisutería, Arte, Papelería y Mercería, Deportes y Fitness, Estética y Belleza, Licores, Otro), Que vendes(Productos, servicios, Productos y Servicios), Tipo de Venta (Mayor, Detal, Mayor y Detal), figura legal (Persona Juridica, Emprendedor con firma personal, Emprendedor solo con RIF), Tipo Empresa (Fabricante, Productor, Distribuidora, Mayorista, Comercio, Restaurant, Supermercado, Abasto, Panaderia, Farmacia), Descripción de lo que vendes (descripcion_ventas), has tenido una linea de compra antes (si, no), has recibido financiamiennto antes (si, de mi proveedor | si de un banco | si de un prestamista, No), que necesitas comprar con tu linea de compra, sitio_web, is_agente_retencion, porcent_retencion_islr, porcent_retencion_iva, porcent_retencion_municipio, monto_ingresos_promedio_onboarding, monto_egresos_promedio_onboarding, monto_utilidad_promedio_onboarding, fecha_registro, ip_registro, fecha_eliminacion, ip_eliminacion, is_acepta_terminos, fecha_acepta_terminos, ip_acepta_terminos, is_acepta_boletin, fecha_acepta_boletin, ip_acepta_boletin, pais (Venezuela), ciudad (Caracas, Valencia, Barquisimeto), representantes_legal_empresa (array), socios_empresa (array), personas_contacto_empresa (array), bancos_empresa(array), is_acepta_declaracion_jurada` (boolean), `fecha_declaracion_jurada`, `ip_declaracion_jurada`. 
-	El formulario de solicitud de línea de crédito debe pedir los siguientes documentos  (el que se hace de segundo dentro del dashboard): Copia RIF, documento constitutivo empresa, cédula de identidad de un socio, referencia bancaria, documento con dirección o contrato de alquiler y las últimas 3 declaraciones de IVA.
  
* **credit\_line\_applications** (Registro de solicitudes)  
  * id (uuid, PK)  
  * customer\_id (fk a customers)  
  * status (Enum: IN\_REVIEW, APPROVED, REJECTED, PAUSED, CANCELED)  
  * documents (jsonb, array de {fileName, url\_supabase})  
  * scoring\_response (jsonb, respuesta de la API externa)  
  * approved\_by (fk a users, NEPPI\_ADMIN, nullable) 
  *	submitted_at (timestamp without time zone, fecha de envío del formulario)
  *	processed_at (timestamp without time zone, fecha de aprobación o rechazo de la peticion)
  * created\_at
  * updated\_at 
  * level_id (fk a level, nivel que fue elegido)  
* **purchases** (Registro de ventas)  
  * id (uuid, PK)  
  * customer\_id (fk a customers)  
  * merchant\_id (fk a merchants)  
  * total\_amount\_bs (Decimal)  
  * total\_amount\_usd (Decimal, Monto Factura) 
  * initial_payment_percentage  
  * initial\_payment\_usd (Decimal, Inicial)  
  * financed\_amount\_usd (Decimal, Monto Financiado)  
  * unfinanced\_amount\_usd (Decimal, Monto No Financiado)  
  * status (Enum: PENDING\_ACCEPTANCE, COMPLETED, CANCELLED)  
  * tasa\_bcv (Decimal)
  *	credit_line (Enum: PYME)
  *	cantidad_cuotas (int)
  *	frecuencia_cuotas (Enum: quincenal, semanal)	
  * pay_percentage_merchant (Decimal)
  *	purchase_date (timestamp without time zone)
  * created\_at  
  * updated\_at  
* **installments** (Cuotas de cada compra)  
  * id (uuid, PK)  
  * purchase\_id (fk a purchases)  
  * installment\_number (Int, 0 para inicial, 1, 2, 3\)  
  * amount\_usd (Decimal)  
  * amount\_bs (Decimal)  
  * due\_date (Date)  
  * status (Enum: PENDING, IN\_CONCILIATION, PAID, OVERDUE)  
  * created\_at, 
  * updated\_at  
* **payments** (Registro de pagos conciliados)  
  * id (uuid, PK)  
  * installment\_id (fk a installments)  
  *	amount_paid_bs (Decimal)
  *	amount_paid_usd (Decimal)
  *	tasa_bcv (Decimal)
  *	divisa (enum: USD, BS)
  *	pay_method (enum: transferencia, pago móvil, deposito en cuenta Bs., deposito en cuenta USD, Debito Inmediato) 
  * payment\_date (Date)  
  * reference\_number (String)  
  * voucher\_url (String, Supabase Storage)  
  * status (Enum: PENDING_BANK, PENDING_CUSTOMER, PENDING_MERCHANT, PENDING_NEPPI, COMPLETED, CANCELLED, REJECTED)
  * conciliated\_by (fk a users, MERCHANT\_ADMIN/MERCHANT\_EXTRA)
  *	pay_by (fk a users, CUSTOMER_ADMIN/ CUSTOMER _EXTRA)
  * created\_at
  * updated_at
* **level** (Niveles de Gamificación)  
  * id (uuid, PK)  
  * name (String: "Bronce", "Plata", "Oro", "Platino")  
  * description (Text)  
  * credit\_inicial (Decimal, ej. 0.50 para 50%)  
  * credit\_limit (Decimal, ej. 300.00)  
  * nro\_cuotas\_fijas (enum: ej. 3)
  *	credit_line (Enum: PYME)
  * status (enum: active, inactive)
* **modulo** (Módulos del sistema para permisos)  
  * id (uuid, PK)  
  * name (String, ej: "Nueva Venta", "Gestionar Usuarios", "Conciliar Pagos")  
  * description (Text)  
  * tipouser (Enum: MERCHANT\_EXTRA, CUSTOMER\_EXTRA, NEPPI_EXTRA)  
* **roles** (Tabla pivote de permisos)  
  * id (uuid, PK)  
  * name (String, ej: "Cajero", "Supervisor", "Comprador")  
  * description (Text)  
  * user\_id (fk a users)
  *	merchant_id (fk a merchants, nullable)
  *	customer_id (fk a customers, nullable)
  *	is_neppi (boolean) (indica que es un  role du un usuario de neppi)
  * modulo\_id (fk a modulo)  
* **sucursales** (Sucursales del Vendedor)  
  * id (uuid, PK)  
  * merchant\_id (fk a merchants)  
  * name (String, ej. "Sucursal Principal")  
  * address (Text)
  *	description (Text)  
* **terminal** (Cajas de una sucursal)  
  * id (uuid, PK)  
  * sucursal\_id (fk a sucursales)  
  * name (String, ej. "Caja 1")
  *	description (Text)	
* **parametros**  
  * id (Int, PK)  
  * tasa\_bcv (Decimal)
  * credit\_days (INT, ejem: 15\)
  * cant\_ **installments** (INT, ejem: 3\)
  * credit\_days\_food (INT, ejem 7\
  * cant\_ **installments\_food** (INT, ejem: 1\)

* **commissions**  
  * id (Int, PK)  
  * commission\_rate (Decimal, ej. 5% \= 0.05)  
  * category (Enum: ALIMENTOS, RESTAURANTES, TECNLOGIA, FERETERRIA, SERVICIOS, COMERCIOS) 
  
* **categories
  * id (uuid, PK)
  * name (String, ej: "Alimentos", "Restaurant", "Ferreteria")
  * description (Text)
  * categories_id (fk a categories)
  * is_subcategory (bolean)

* **	customer_merchant 
  *	id (uuid, PK)
  *	merchant_id (fk a merchants)
  *	customer_id (fk a customers) 
  *	fecha_primera_compra (date and hour)


## **7\. Requisitos No Funcionales (MVP)**

* **Rendimiento:** Carga inicial de la PWA \< 3 segundos. . Las interacciones de la UI deben ser fluidas y sin demoras perceptibles.  
* **Seguridad:** Validaciones Zod en todos los endpoints de API, Comunicación sobre HTTPS. Contraseñas hasheadas (bcrypt). Protección contra XSS y CSRF. Uso estricto de variables de entorno para secretos (.env). Row Level Security (RLS) en Supabase para aislamiento de datos. Autenticación por API Key para consumo externo.  
* **Escalabilidad:** La arquitectura de Monolito Modular debe permitir añadir nuevas funcionalidades sin degradar el rendimiento. La base de datos en PostgreSQL soporta el crecimiento.  
* **Apificación:** Los endpoints de los módulos principales deben diseñarse desde el inicio para poder ser consumidos por aplicaciones externas (apps móviles, ERPs de clientes) de forma segura.  
* **PWA:** La aplicación debe ser una Progressive Web App instalable.  
* **Responsividad:** Diseño 100% responsive (móvil, tablet, desktop).  
* **Usabilidad (UI/UX):** Estética FinTech 2025, limpia, profesional. Paleta de colores (Morado \#6D28D9, Lavanda \#EDE9FE).

## **8\. Fuera del Alcance (Para v1.0)**

Para mantener el enfoque del MVP, los siguientes elementos quedan explícitamente **FUERA** del alcance:

* **NO** aplicaciones móviles nativas.  
* **NO** integración con pasarelas de pago automáticas (Pagos y Conciliación son manuales).  
* **NO** cobro automático de comisiones a Vendedores (es manual).  
* **NO** reportes analíticos avanzados ni exportación PDF/CSV (Excepto la exportación de cartera para Neppi Admin).  
* **NO** sistema de "Subida de Nivel" automático basado en comportamiento (Los niveles se asignan manualmente en v1.0). Sistema de "Subida de Nivel": Lógica para que los clientes con buen historial de pago puedan solicitar o recibir automáticamente un aumento de su línea de crédito (subir de nivel).  
* **NO** integración directa con ERPs o widgets de e-commerce. Integraciones: Widget para E-commerce, conexión con burós de crédito, etc.  
* **NO** motor de riesgo interno (Usamos API externa \+ aprobación manual). Motor de Riesgo (v2): Automatizar la asignación de niveles de crédito basada en reglas y datos.  
* **NO** mensajería interna o chat.

* Ecommerce interno para que vendedores publiquen productos, y compradores puedan adquirirlos sin salir de Neppi.

* Conexión con aplicaciones de Onboarding digital de AML

## **9\. Métricas de Éxito (KPIs)**

* **Adquisición:**  
  * Nº de nuevos compradores que completan la solicitud de crédito por semana. Nº de Compradores que completan el onboarding.  
  * Nº de nuevos comercios afiliados por mes. Nº de Vendedores que completan el onboarding.  
* **Activación:**  
  * **Tasa de Aprobación de Crédito:** % de solicitudes que son aprobadas por el scoring.  
  * **Tasa de Primera Compra:** % de compradores aprobados que realizan su primera compra en los primeros 15 días.  
* **Transaccional:**   
  * Volumen Total Procesado (TPV).  
  * Ticket Promedio por Compra.  
* **Retención:**  
  * **Tasa de Compra Recurrente:** % de compradores que realizan más de una compra al mes.  
  * **Tasa de Churn:** % de comercios o compradores que abandonan la plataforma.  
* **Salud de la Cartera:**  
  * **Volumen Total Procesado (TPV):** Monto total de las compras financiadas.  
  * **Tasa de Mora a 15, 30, 45 y mayor a 45 días:** % de la cartera con al menos una cuota vencida por más de 30 días.

  * **Nro. de comisiones pagadas a Neppi**

