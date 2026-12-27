FROM node:24-alpine AS build

WORKDIR /app

RUN npm i -g pnpm@11.9.0

COPY package.json pnpm-lock.yaml ./

RUN pnpm i --frozen-lockfile

COPY . .

RUN pnpm build


FROM nginx:stable-alpine AS prod

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
