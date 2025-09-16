FROM oven/bun:alpine
WORKDIR /app
COPY package.json bun.lock /./
RUN bun install
COPY . .
EXPOSE 2021
CMD ["bun", "dev"]