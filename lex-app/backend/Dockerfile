# Usa Node como base
FROM node:18

# Crea y entra al directorio de trabajo
WORKDIR /app

# Copia los archivos necesarios
COPY package*.json ./
RUN npm install

COPY . .

# Expón el puerto (ajusta si usas otro)
EXPOSE 3000

# Comando para iniciar el servidor
CMD ["node", "index.js"]
