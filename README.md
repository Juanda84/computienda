# Computienda Empresas

Sitio B2B de una sola página construido con Next.js, React y TypeScript. Esta entrega ejecuta la aplicación como **un servicio Node.js** gestionado por Coolify.

## Publicar desde GitHub en Coolify

1. Descomprime el paquete y sube **los archivos y carpetas de su interior** a la raíz de un repositorio de GitHub. En la raíz deben quedar `docker-compose.yml`, `Dockerfile`, `package.json`, `app/`, `components/` y `public/`.
2. En Coolify crea un recurso **Docker Compose** conectado a ese repositorio y selecciona `docker-compose.yml` como archivo de Compose.
3. Asigna el dominio al servicio **frontend**, puerto interno **3000**. Activa HTTPS en Coolify y despliega. Apunta el DNS de tu dominio al servidor según la configuración de Coolify.

El YAML define un único servicio `frontend`. La imagen `node:22-bookworm-slim` se declara en el `Dockerfile`, no como un segundo servicio: allí se instalan dependencias, se compila Next.js y se configura `node server.js` como proceso de producción. El bloque `build` del YAML indica a Coolify que use ese Dockerfile. No requiere PostgreSQL, Redis ni volúmenes. No se publica el puerto 3000 directamente en Internet; Coolify lo conecta a su proxy.

## Desarrollo local

Requiere Node.js 22+ y pnpm 11. `corepack enable`, `corepack pnpm install --frozen-lockfile`, `corepack pnpm dev`.

`node_modules/` y `.next/` son generados y no se suben a GitHub. No publiques archivos `.env` ni claves. Los únicos destinos externos de la página son la tienda y WhatsApp.

Las antiguas rutas `/contacto`, `/experiencia`, `/nosotros`, `/soluciones` y `/soporte` redirigen a sus secciones en la portada.
