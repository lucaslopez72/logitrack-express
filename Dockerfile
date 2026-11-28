# ---------- Etapa 1: compilar la app ----------
FROM node:24-alpine AS build
WORKDIR /app

# Primero solo los package*.json para aprovechar la caché de capas
COPY package*.json ./
RUN npm ci

COPY . .
RUN npx ng build

# ---------- Etapa 2: servir los estáticos con nginx ----------
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/www /usr/share/nginx/html

EXPOSE 80
