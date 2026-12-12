# Practica Final DevOps - CI/CD con GitHub Actions

Aplicacion web "Hola Mundo" en Node.js/Express con pipeline CI/CD completo.

## Que hace el pipeline (`.github/workflows/ci-cd.yml`)

Al hacer `push` a `main`:

1. **test**: instala dependencias (`npm ci`) y ejecuta la prueba unitaria (`npm test`).
2. **docker**: construye la imagen y la sube a Docker Hub (`latest` y SHA del commit).
3. **deploy**: dispara el despliegue en Render con su API.

Cada job depende del anterior: si las pruebas fallan, no se sube la imagen ni se despliega.

## Ejecutar en local

```bash
npm install
npm test
npm start        # http://localhost:3000
```

## Ejecutar con Docker

```bash
docker build -t practica-final-devops .
docker run -p 3000:3000 practica-final-devops
```

## Secrets requeridos en GitHub

| Secret | Valor |
|---|---|
| `DOCKER_USERNAME` | Usuario de Docker Hub |
| `DOCKER_PASSWORD` | Access Token de Docker Hub |
| `RENDER_API_KEY` | API Key de Render |
| `RENDER_SERVICE_ID` | ID del servicio en Render (`srv-...`) |
