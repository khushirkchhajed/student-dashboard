# Step 1: Use Node.js for building
FROM node:18 AS build

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the app
COPY . .

CMD ["npm", "run", "dev"]

# Build the app
RUN npm run build

# Step 2: Serve with nginx
FROM nginx:alpine

# Copy build output to nginx's HTML folder
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
