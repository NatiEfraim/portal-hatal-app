# Stage 1: Install dependencies
FROM node:21.5-alpine AS deps

ENV NEXT_PUBLIC_API_URL=http://host.docker.internal:8000/api

WORKDIR /app

# Copy only the package files for caching optimization
COPY package*.json ./

# Install dependencies
RUN npm ci


# Stage 2: Build the application
FROM node:21.5-alpine AS builder

WORKDIR /app

# Copy all application files and node_modules from the deps stage
COPY . .
COPY --from=deps /app/node_modules ./node_modules

# Build the application
RUN npm run build


# Stage 3: Run the application
FROM node:21.5-alpine AS runner

WORKDIR /app

# Copy only necessary files to the runtime image
COPY --from=builder /.next/standalone ./


# Expose the application port
EXPOSE 8080

# Start the application
CMD ["node", "server.js"]
