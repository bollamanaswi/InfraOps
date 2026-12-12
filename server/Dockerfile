# Use Node.js 18 LTS as base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy TypeScript config and source code
COPY tsconfig.json ./
COPY src/ ./src/

# Install dev dependencies temporarily to build
RUN npm ci
RUN npm run build

# Remove dev dependencies to keep image size small
RUN npm ci --only=production && npm cache clean --force

# Expose port
EXPOSE 3000

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs
RUN adduser -S server -u 1001
USER server

# Start the application
CMD ["npm", "start"]