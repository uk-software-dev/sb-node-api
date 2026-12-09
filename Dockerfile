# Start from a small official Node image (check Docker Hub for the current LTS tag)
FROM node:24-slim

# All following commands run inside /app in the image
WORKDIR /app

# Copy only the dependency files first, so this layer is cached
COPY package.json package-lock.json ./

# Install exact versions from the lockfile, skipping dev dependencies
RUN npm ci --omit=dev

# Now copy your code
COPY sb-node-api/ ./sb-node-api/

# Switch to the non-root user that the Node image provides
USER node

# Document the port the app listens on
EXPOSE 3000

# Start the app (JSON form, so Node receives stop signals directly)
CMD ["node", "sb-node-api/index.js"]