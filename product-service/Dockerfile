# Use official lightweight Node.js LTS image
FROM node:20-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package manifests first to leverage Docker layer caching
COPY package*.json ./

# Install production dependencies
RUN npm install --omit=dev

# Copy application source code
COPY . .

# Expose the service port
EXPOSE 3001

# Start the microservice
# Note: Verify the start script in package.json (or replace with ["node", "index.js"] / ["node", "server.js"])
CMD ["npm", "start"]
