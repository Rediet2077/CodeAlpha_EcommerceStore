# Backend API + product photos (used by Render's Docker service, build context = repo root)
FROM node:20-alpine

WORKDIR /app

COPY backend/package*.json ./
RUN npm install --omit=dev

COPY backend/server.js ./
COPY src/data/products.json /app/data/products.json
COPY public/ChatExport_2026-07-23/ChatExport_2026-07-23/photos /app/photos

ENV DATA_PATH=/app/data/products.json
ENV PHOTOS_PATH=/app/photos
# Render injects PORT at runtime (default 10000)
EXPOSE 10000

CMD ["node", "server.js"]
