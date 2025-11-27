# Stage 1: Build the frontend
FROM node:20-alpine AS build

# Set working directory
WORKDIR /app


# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy local source code
COPY . .

# Build the production-ready frontend
RUN npm run build

# Stage 2: Serve using NGINX
FROM nginx:alpine

# Copy build output to NGINX html directory
COPY --from=build /app/build /usr/share/nginx/html

# Copy custom NGINX config if needed (optional)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Start NGINX
CMD ["nginx", "-g", "daemon off;"]
