FROM node:26 as build-stage

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build --prod

From nginx:alpine

COPY nginx.conf /etc/nginx/nginx.conf

COPY --from=build-stage /app/dist/book-network-ui/browser /usr/share/nginx/html
RUN mv -f /usr/share/nginx/html/index.csr.html /usr/share/nginx/html/index.html

EXPOSE 80

