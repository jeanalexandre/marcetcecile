# Image du site de démonstration (staging), pour Coolify.
# Contexte de build : la racine du dépôt.
#   docker build -f deploy/staging/Dockerfile --build-arg SITE_URL=https://marcetcecile.staging.jajalab.fr .
FROM node:24-alpine AS construction
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG SITE_URL=https://marcetcecile.staging.jajalab.fr
ENV SITE_URL=$SITE_URL
ENV PUBLIC_STAGING=true
RUN npm run build

FROM nginx:1.29-alpine
COPY deploy/staging/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=construction /app/dist /usr/share/nginx/html
EXPOSE 80
