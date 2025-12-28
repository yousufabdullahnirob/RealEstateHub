FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Expose port 5173
EXPOSE 5173

# Run with --host to allow access from outside container
CMD ["npm", "run", "dev", "--", "--host"]
