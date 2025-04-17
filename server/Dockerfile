# Build stage
FROM node:18-alpine

# Set the working directory in container image
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

RUN npm ci --production

COPY . .

# Run Prisma generate inside the container
RUN npx prisma generate

EXPOSE 4000
CMD ["npm", "start"]
# This assumes we are using something like Express, Koa, etc.
