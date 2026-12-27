FROM node:24-slim

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY telegram.ts worker.ts ./

USER node

CMD ["node", "worker.ts"]
