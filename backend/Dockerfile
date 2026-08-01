FROM node:20-alpine

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install --production

# Copy server code and product data
COPY server.js ./

# Expose port
EXPOSE 5000

CMD ["node", "server.js"]
