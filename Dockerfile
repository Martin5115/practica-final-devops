# Imagen base ligera de Node.js
FROM node:20-alpine

WORKDIR /app

# Instalar solo dependencias de produccion (aprovecha la cache de Docker)
COPY package*.json ./
RUN npm ci --omit=dev

# Copiar el codigo de la aplicacion
COPY . .

EXPOSE 3000

CMD ["node", "server.js"]
