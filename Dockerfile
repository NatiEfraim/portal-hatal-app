# Stage 1: Install dependencies
FROM node:21.5-alpine AS base


# Stage 1: Install dependencies
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package*.json package-lock.json ./
RUN npm ci 


# Stage 2: Build the application
FROM node:21.5-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_PUBLIC_API_URL=https://portalhataldev.idf/api
ENV NEXT_PUBLIC_ADFS_URL=https://vm0099adfs.army.secret
# Move ADFS-specific files to the correct locations
RUN mv /app/ADFS/axios.js /app/lib && \
    mv /app/ADFS/useAuth.js /app/hooks && \
    mv /app/ADFS/page.js /app && \
    rm -rf /app/ADFS
# Build the Next.js application
RUN npm run build

# Stage 3: Runtime image
FROM node:21.5-alpine AS runner
WORKDIR /app



COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 8080

CMD ["node", "server.js"]
