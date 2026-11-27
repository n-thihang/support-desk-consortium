#!/bin/bash

# Build the Docker image
docker compose build

# Run the Docker container in detached mode
docker compose up -d --remove-orphans

# docker exec -u root support_desk_consortium npm install
# docker exec -u root support_desk_consortium npm run build
# docker compose restart