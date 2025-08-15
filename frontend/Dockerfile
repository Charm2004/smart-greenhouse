# Frontend Dockerfile (build + static serve)
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install
COPY . .
RUN npm run build || npm run build --if-present

FROM nginx:alpine
COPY --from=build /app/dist/greenhouse /usr/share/nginx/html
EXPOSE 80
CMD ["nginx","-g","daemon off;"]
