# Multi-stage production Dockerfile for Fresher Engineer Roadmap Platform
FROM node:18-alpine AS base

WORKDIR /app

# Copy package manifests
COPY package.json package-lock.json* ./

# Install production dependencies
RUN npm ci --only=production || npm install --only=production

# Copy application source files
COPY . .

EXPOSE 3000

ENV NODE_ENV=production
ENV PORT=3000

CMD ["node", "server.js"]
