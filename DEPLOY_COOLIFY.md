# Computienda Empresas en Coolify

Este repositorio contiene el código fuente. La imagen Docker compila la web con Next.js en modo estático y Nginx la sirve por HTTP. No necesita base de datos ni variables de entorno en producción.

## Publicar

1. Subir el contenido de este paquete a un repositorio GitHub privado o público.
2. En Coolify: **New Resource → Git Repository → Docker Compose**. Conectar ese repositorio y seleccionar `docker-compose.yml` en la raíz.
3. Asignar el dominio a `computienda` y el puerto interno **80**. Activar HTTPS desde Coolify y desplegar.
4. Conectar el DNS del dominio a tu servidor según indique Coolify.

Cada despliegue vuelve a compilar la web; el primer build descarga dependencias. No publiques archivos `.env` ni claves en GitHub.

## Desarrollo local

Requiere Node.js 22 o superior y pnpm 11. `corepack pnpm install --frozen-lockfile` y `corepack pnpm dev` inician el proyecto. Para probar el mismo contenedor de producción: `docker compose up --build -d`; abre `http://localhost` únicamente si añades temporalmente `ports: ["8080:80"]` y visitas `http://localhost:8080`.

El archivo `.openai/hosting.json` pertenece a Sites y no se usa en Coolify. El botón de tienda y los enlaces de WhatsApp siguen definidos en el código de la web.
