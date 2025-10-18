# Use a secure and efficient base image
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and install dependencies (cached layer)
COPY package*.json ./
RUN npm install

# Copy all other application code
COPY . .

# Expose the port the Express server is listening on
EXPOSE 5000

# Command to start the application
CMD [ "node", "server.js" ]