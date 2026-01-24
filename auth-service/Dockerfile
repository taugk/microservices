# Gunakan Node.js LTS versi Alpine (lebih ringan)
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Install dependencies terlebih dahulu untuk caching yang lebih baik
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Expose port yang digunakan oleh service
EXPOSE 3001

# Set environment variable untuk production
ENV NODE_ENV=production

# Command untuk menjalankan aplikasi
CMD ["node", "src/app.js"]