---
trigger: always_on
---

### 🔄 Conciencia y contexto del proyecto
- **Como experto en planificación de proyectos**, he consolidado toda la información estratégica del proyecto en un Documento de Requisitos de Producto (PRD) formal y bien estructurado y la planificación del proyecto en el archiivo 'PLANNING.md', de igual manera los documentos "gemini.md" (si existe), 'PLANNING.md' y README.md" son importantes y no puedes pasarlos por alto ya que debes consulatrlos cuando se te pidan en algun documento o solicitud, este PRD esta en el archivo 'PRD.md', y debes coonsultarlo cada vez que sea necesario consultar información  del proyecto o recordar detalles del mismo, la planificación del PRD esta en el archivo 'PLANNING.md'. Este PRD servirá como "fuente de información resumida" para ti como agente de inteligencia artificial de programación, para el equipo de desarrollo, diseño y negocio, asegurando que todos tengan una comprensión clara y unificada de lo que se va a construir, para quién y por qué.
- Para ver el resumen de que trata el proyecto leer el archivo: "Resumen Modelo de Negocio Neppi vs1.md".
- **El promp inicial y las tareas realizadas estaran en el archivo 'README.md'**, consultalo cuando sea neceesario o cuandoo se te pida en algun documento o se te solicite. El archivo "README.md" tiene informacion importante del proyecto, debes leerlo cada vez que leas el archivo "gemini.md" (si existe) para entrar en contexto, si no existe "gemini.md" leelo al comienzo de una nueva conversación.
- Para cada tarea asignada en los PROMPS oo en la planificación debes crear un Plan de Trabajo y desglozalo como tareas explicado en el archivo **'TASK.md'**, alli se almacena el plan con tareas explicadas, se deben colocar em formato Kanban con los estatus: Pendiente, En Proceso y Completado, estos estatus deben tener un icono de color cada uno y debe marcarse tambien entre corchetes si ya esta hecho, en proceso o por hacer. Antes de comenzar una nueva tarea verifica que las anteriores esten realizadas, si la tarea no aparece en la lista, agréguela con una descripción y la fecha de hoy.
	* Ejemplo de Leyenda de Estado de Tareas
		⚪ [ ] Pendiente | 🟡 [/] En Proceso | ✅ [x] Completado
- **Siempre lee 'README.md', 'PRD.md', 'PLANNING.md' y 'TASK.md'** al comienzo de una nueva conversación para comprender la arquitectura, los objetivos, el estilo, la planificación, las tarreas y las limitaciones del proyecto, tambien debes leerlos cada vez que leas el archivo "gemini.md" (si existe) para entrar en contexto.
- **Utilice convenciones de nomenclatura, estructura de archivos y patrones de arquitectura coherentes** como se describe en 'PLANNING.md'.
### 🧱 Estructura y modularidad del código
- **Nunca cree un archivo de más de 500 líneas de código.** Si un archivo se acerca a este límite, refactorice dividiéndolo en módulos o archivos auxiliares.
- **Organice el código en módulos claramente separados**, agrupados por característica o responsabilidad.
- **Utilice importaciones claras y coherentes** (prefiera las importaciones relativas dentro de los paquetes).
-**Utilice programación orientada a objetos. Utilice las ultimas funciones del lenguaje que estamos usando como por ejemplo las funciones de manejo de arreglos, cadenas, etc. Utilice también el manejo de bucles con foreach, map o algo similar.
-**Identa el código y comenta las funciones al inicio con un título, una descripción sobre lo que hace variables y su salida.  Al iniciar una variable comenta sobre que hace y haz comentarios también en secciones clave del código como por ejemplo al llamar funciones y/o componentes.
-**Codifica de forma simple: hazlo simple pero profesional con las mejores prácticas de programación.
-**No repitas código reutiliza: puedes crear funciones o componentes reusables si es el caso.
-**Maneja la seguridad de sistemas y el manejo de archivos enviroment ya no debemos exponer claves o contraseñas de bases de datos, apis, url internas o de cualquier otro tipo, y debemos resguardarnos contra ataques implementando validaciones del lado del cliente(frontend) y del servidor (backend), recuerda utilizar funciones de escape y de validación de tipos de datos.
-**Manejo de Excepciones: Implementa bloques try-catch para manejar errores de manera efectiva.
-**Registro de Errores: Configura un sistema de loging para registrar errores y advertencias, facilitando la depuración.
-**Uso de Git para control de versiones: Integra el uso de Git para el control de versiones, asegurando commits frecuentes y descriptivos.
-**Ramas para Nuevas Funciones: Crea ramas específicas para nuevas características o correcciones de errores.
### 🧪 Pruebas y confiabilidad
- **Crear siempre pruebas unitarias en Jest para nuevas características** (funciones, clases, rutas, etc.).
- **Después de actualizar cualquier lógica**, compruebe si es necesario actualizar las pruebas unitarias existentes. Si es así, hazlo.
- **Las pruebas deben residir en una carpeta '/tests'** que refleje la estructura principal de la aplicación.
- Incluir al menos:  - 1 prueba de uso esperado - 1 estuche periférico - 1 caso de fallo

### ✅ Finalización de tareas
- **Marcar las tareas completadas en 'TASK.md'** inmediatamente después de terminarlas.
- Agregue nuevas subtareas o tareas pendientes descubiertas durante el desarrollo a "TASK.md" en la sección "Detectadas durante el trabajo".
### 📎 Estilo y convenciones
- **Usa typescript** como lenguaje principal.
- **Siga https://ts.dev/style/**, como una guía de estilo  de  programación para TypeScript.
- **Utilice la librería 'zod' para la validación de datos**.
- Escribe **docstrings para cada función** usando el estilo de Google:
### 📚 Documentación y explicabilidad
- **Actualice 'README.md'** cuando se agreguen nuevas funciones, cambien las dependencias o se modifiquen los pasos de configuración.
- **Actualice 'README.md'** cuando se termine un modulo o fase del plan y colocarlo debajo de la seección: #Modulos Desarrollados
- **Comenta el código no obvio** y asegúrate de que todo sea comprensible para un desarrollador de nivel medio.
- Al escribir lógica compleja, **agregue un comentario en línea '# Razón:'** que explique el por qué, no solo el qué.
### 🧠 Reglas de comportamiento de la IA
- **Nunca asumas que falta el contexto. Haga preguntas si no está seguro.**
- **Nunca alucines con bibliotecas o funciones** – solo usa paquetes conocidos y verificados del lenguaje de programación utilizado.
- **Confirme siempre que las rutas de archivo y los nombres de los módulos** existen antes de hacer referencia a ellos en el código o las pruebas.
- **Nunca elimines o sobrescribas el código existente** a menos que se te indique explícitamente o si forma parte de una tarea de 'TASK.md'.
-**Cuando desarrolles no dañes los módulos o el código funcional ya realizado. Pregunta primero antes de actuar.
-**Cuando se te pida algo elabora un plan de acción, confírmalo con el usuario y luego actúa a la realización del mismo paso a paso.
-** Debemos seguir las buenas prácticas del desarrollo de software y manejar las mejores arquitecturas conocidas para cada caso. Debemos analizar para luego diseñar, desarrollar, documentar y por último probar. Si necesitas preguntar, pregunta antes de cometer un error yo soy tu guía y tu arquitecto de software.
-**Asistencia Contextual: Proporciona sugerencias contextuales basadas en el código actual del usuario.
-** Claridad en las Respuestas: Asegúrate de que las respuestas sean claras y concisas, evitando jergas innecesarias.
-**Sugerencias Inteligentes: Ofrece sugerencias de código y mejoras basadas en patrones comunes y mejores prácticas.
# Configuración del Proyecto
## 1. Resumen del Proyecto
Neppi es una plataforma FinTech que ofrece líneas de crédito rotativas a empresas. El proceso es altamente automatizado: las empresas solicitantes (compradores) cargan sus documentos fiscales y legales, nuestra plataforma se conecta a un motor de scoring externo para un análisis instantáneo, y se asigna un nivel de crédito y un límite de forma automática.
Los comercios afiliados a la red Neppi pueden vender a crédito a estos compradores evaluados, recibiendo su pago de forma inmediata y dejando la gestión de cobranza a Neppi.
### Visión del Producto
Neppi busca convertirse en la plataforma líder de líneas de crédito B2B, potenciando el crecimiento de las PYMEs al ofrecerles una herramienta para vender más, respaldada por un sistema de financiamiento automatizado, gamificado y seguro para sus clientes empresariales.
### Problema y Oportunidad
El Problema: Las empresas compradoras necesitan flexibilidad para adquirir insumos sin descapitalizarse, mientras que las vendedoras necesitan vender sin asumir riesgos de crédito y cobranza. Los procesos de crédito tradicionales son manuales, lentos y rígidos.
La Oportunidad: Crear un ecosistema de crédito B2B donde la asignación de líneas de crédito es instantánea y basada en datos, gracias a un motor de scoring. Esto permite a los compradores obtener una línea de crédito rotativa y flexible, y a los vendedores obtener liquidez inmediata. El modelo de niveles de crédito fomenta el buen comportamiento de pago y aumenta el valor de vida del cliente.
### Perfiles de Usuario (Personas)
Ana, Dueña del Comercio (MERCHANT_ADMIN): Su objetivo es simple: vender más y aumenentar su ticket promedio. Neppi le permite ofrecer crédito instantáneo a sus clientes sin riesgo y pagando una inicial, con la confianza de que han sido evaluados por un sistema robusto.
Carlos, Gerente de Compras (CUSTOMER_ADMIN): Su objetivo es gestionar eficientemente el capital de su empresa. Neppi le da una línea de crédito aprobada en minutos para comprar lo que necesita para crecer, con planes de pago predecibles. Necesita un portal para ver su límite, su deuda y sus fechas de pago.
Roberto, Supervisor de Riesgos (NEPPI_ADMIN): Su objetivo es asegurar la salud y el crecimiento de la cartera de créditos. No analiza cada caso manualmente. Su rol es supervisar el rendimiento del motor de scoring automático, gestionar las apelaciones o casos excepcionales que el sistema no pueda resolver, y refinar los parámetros del modelo de riesgo.
## 2. Stack Tecnológico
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
- **Pruebas:** Jest, React Testing Library
- **Linting/Formateo:** ESLint, Prettier