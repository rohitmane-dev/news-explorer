# ---- News Explorer Backend ----
# Multi-arch: linux/amd64, linux/arm64

FROM node:18-alpine

WORKDIR /app

# Install dependencies first for better layer caching
COPY package*.json ./
RUN npm ci --omit=dev

# Copy application source
COPY server.js ./

# Expose backend port
EXPOSE 5000

# Run the proxy server
CMD ["node", "server.js"]
