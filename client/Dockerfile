# Build stage
FROM node:18-alpine AS builder

# Set the working directory in container image
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy all the files
COPY . .

# Build the Next.js app
RUN npm run build


# Production stage
FROM node:18-alpine AS runner

WORKDIR /app

# Only copy what's needed to run
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "start"]

# Warning: Make sure next.config.js does not have experimental features that break static export or production build.
