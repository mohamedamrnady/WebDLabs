# syntax=docker/dockerfile:1

ARG NODE_VERSION=22.21.0
FROM node:${NODE_VERSION}-alpine

ENV NODE_ENV=production

WORKDIR /usr/src/app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

USER node

COPY --chown=node:node . .

EXPOSE 5000

CMD ["node", "server.js"]
