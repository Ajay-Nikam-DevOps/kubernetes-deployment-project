# Use official Node.js LTS image
FROM node:18

# Set working directory
WORKDIR /app

# Copy package.json & install dependencies
COPY package*.json ./
RUN npm install

# Copy all app files
COPY . .

# Expose port 3000
EXPOSE 3000

# Start app
CMD ["node", "server.js"]
