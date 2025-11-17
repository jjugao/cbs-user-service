# Base image
FROM node:24-alpine AS builder

# Set environment variables.
ENV PORT=3000

# Set the working directory of the application to `/app`.
WORKDIR /app

# Copy the `package.json` and `package-lock.json` files.
COPY package*.json ./

# Install the appliction dependecies.
RUN npm install

# Copy the rest of the application source code to the working directory.
COPY . .

# Temporarily install TypeScript and run the compiler.
RUN npx tsc

# Run Jest tests
# The '|| exit 1' ensures that the build fails if tests do not pass.
RUN npm test || exit 1

# Expose the port on which the Node application will listen.
EXPOSE ${PORT}

# Run the application when the container starts.
CMD ["node", "dist/index.js"]
