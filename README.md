# start-docker-nginx

A simple Node.js/Express app that serves "Hello World from Docker!" on port 5000, containerized with Docker.

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/)

## Build the image

```bash
docker build -t start-docker-nginx .
```

## Run the container

```bash
docker run -p 5000:5000 start-docker-nginx
```

The app will be available at [http://localhost:5000](http://localhost:5000).

## Run without Docker

```bash
npm install
npm start
```
