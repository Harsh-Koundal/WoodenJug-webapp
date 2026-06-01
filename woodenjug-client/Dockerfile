# Build Stage 
FROM node:18-alpine AS builder

WORKDIR /app

# Build-time environment variables
ARG VITE_REACT_APP_BACKEND_BASEURL
ARG STRIPE_PUBLIC_KEY

ENV VITE_REACT_APP_BACKEND_BASEURL=$VITE_REACT_APP_BACKEND_BASEURL
ENV STRIPE_PUBLIC_KEY=$STRIPE_PUBLIC_KEY
ENV NODE_OPTIONS="--max-old-space-size=4096"

# Install deps
COPY package*.json ./
RUN npm install --include=optional

# Copy project
COPY . .

# Build react app
RUN npm run build

# Production Nginx Stage 
FROM nginx:alpine

# Copy build output
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
