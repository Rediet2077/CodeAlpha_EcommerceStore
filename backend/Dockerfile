FROM node:20-alpine

WORKDIR /app

# Copy and install dependencies
COPY package*.json ./
RUN npm install --production

# Copy server code
COPY server.js ./

# Copy product data and photos from build context
COPY ../src/data /app/data
COPY ../public/ChatExport_2026-07-23/ChatExport_2026-07-23/photos /app/photos

# Set env vars for container paths
ENV DATA_PATH=/app/data/products.json
ENV PHOTOS_PATH=/app/photos
ENV PORT=5000

EXPOSE 5000

CMD ["node", "server.js"]
