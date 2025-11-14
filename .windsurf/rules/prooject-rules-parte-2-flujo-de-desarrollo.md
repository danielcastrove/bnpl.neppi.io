---
trigger: always_on
---

# Continuación Reglas del Proyecto

## 3. Flujo de Desarrollo

### Configuración: 1.  Instalar dependencias del backend: `npm install`. 2.  Instalar dependencias del frontend: `cd client && npm install`

### Ejecutar la Aplicación: - **Ejecutar servidor backend (modo desarrollo):** `npm run dev:server`. - **Ejecutar servidor frontend (modo desarrollo):** `npm run dev:client`. - **Compilar para producción:** `npm run build`

### Ejecutar Pruebas: - **Ejecutar todas las pruebas:** `npm test`. - **Ejecutar pruebas en modo de observación (watch mode):** `npm test -- --watch`

### Linting y Formateo: - **Verificar errores de linting:** `npm run lint`. - **Corregir errores de linting:** `npm run lint:fix`. - **Formatear código:** `npm run format`

## 4. Convenciones y Mejores Prácticas: - **Mensajes de Commit:** Seguir la especificación de [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/). - **Ramificaciones (Branching):** Usar los prefijos `feature/`, `bugfix/`, o `chore/` para los nombres de las ramas. - **Estilos:** Usar clases de utilidad de Tailwind CSS. Evitar escribir archivos CSS personalizados. - **Gestión de Estado:** Usar Zustand. - **API:** Todos los endpoints deben estar versionados (ej., `/api/v1/...`).

### Control de Versiones: Se recomienda encarecidamente utilizar [Git](https://git-scm.com/) para el control de versiones en lugar de crear carpetas de versiones manualmente. Esto proporcionará un historial del proyecto más robusto y manejable.

### Estilo de Código: * **Formato:** Utiliza un formateador de código como [Prettier](https://prettier.io/) para asegurar un estilo de código consistente en todo el proyecto. * **Linting:** Utiliza un linter como [ESLint](https://eslint.io/) para detectar posibles errores y hacer cumplir los estándares de codificación. 

### Estructura del Proyecto: * **Diseño:** Arquitectura de Monolito Modular, organizado por dominios de negocio (auth, onboarding, credit, purchases, collections, payouts). * **APIs:** El diseño debe ser "API-first" para facilitar el consumo futuro por apps móviles o ERPs de clientes (requerirá autenticación por API Key). 

### Gestión de Dependencias: Si comienzas a usar librerías de terceros, utiliza un gestor de paquetes como [npm](https://www.npmjs.com/) o [yarn](https://yarnpkg.com/) para gestionarlas. Esto se hace creando un archivo `package.json`.

## 5. Comandos Importantes: - `npm install`: Instalar todas las dependencias. - `npm test`: Ejecutar todas las pruebas. - `npm run dev`: Iniciar los servidores de desarrollo para el frontend y el backend.