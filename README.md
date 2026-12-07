# Node.js Microservices — Docker & Docker Compose Setup

This project containerizes and orchestrates three Node.js microservices (**User Service**, **Product Service**, and **Gateway Service**) using Docker and Docker Compose over a shared bridge network.

## Architecture Overview

| Service | Container Name | Host Port | Container Port | Internal URL |
| :--- | :--- | :---: | :---: | :--- |
| **User Service** | `user-service` | `3000` | `3000` | `http://user-service:3000` |
| **Product Service** | `product-service` | `3001` | `3001` | `http://product-service:3001` |
| **Gateway Service** | `gateway-service` | `3003` | `3003` | `http://gateway-service:3003` |

All services communicate over the dedicated `microservices-net` bridge network defined in `docker-compose.yml`.

---

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) (v20.10 or higher)
- [Docker Compose](https://docs.docker.com/compose/install/) (v2.x or v1.29+)

Verify installation:
```bash
docker --version
docker compose version
```

---

## Setup Instructions

1. **Clone the forked repository:**
   ```bash
   git clone <your-forked-repo-url>
   cd <repo-folder-name>
   ```

2. **Build and start all containers:**
   ```bash
   docker compose up --build
   ```
   *(If using legacy Docker Compose v1, run `docker-compose up --build`.)*

3. **Run in detached (background) mode (optional):**
   ```bash
   docker compose up -d --build
   ```

4. **Verify running containers:**
   ```bash
   docker compose ps
   ```

5. **Stop and remove containers & network:**
   ```bash
   docker compose down
   ```

---

## How to Test Each Service

Once all containers are running, verify each microservice via your browser or `curl`:

### 1. User Service (Port 3000)
```bash
curl -i http://localhost:3000
# If the service exposes a /users endpoint:
curl -i http://localhost:3000/users
```

### 2. Product Service (Port 3001)
```bash
curl -i http://localhost:3001
# If the service exposes a /products endpoint:
curl -i http://localhost:3001/products
```

### 3. Gateway Service (Port 3003)
```bash
curl -i http://localhost:3003
# Test proxied routes through the gateway (adjust paths to match your gateway routes):
curl -i http://localhost:3003/users
curl -i http://localhost:3003/products
```

### Check Container Logs
```bash
docker compose logs -f
# Or inspect a specific service:
docker compose logs -f gateway-service
```

---

## Troubleshooting Tips

- **Port already in use (`Bind for 0.0.0.0:3000 failed`):**
  Stop any local Node.js processes occupying ports `3000`, `3001`, or `3003`, or update the host-side port mapping in `docker-compose.yml` (e.g., `"4000:3000"`).
- **Gateway cannot reach User or Product service (`ECONNREFUSED 127.0.0.1:3000`):**
  Inside Docker containers, `localhost` refers to the container itself. Ensure the Gateway service uses the Docker Compose service hostnames (`http://user-service:3000` and `http://product-service:3001`) instead of `localhost`.
- **Container exits immediately (`Missing script: "start"`):**
  Inspect the service's `package.json`. If no `"start"` script is defined, update the `CMD` in that service's `Dockerfile` to point directly to the entry file (for example, `CMD ["node", "index.js"]` or `CMD ["node", "server.js"]`).
- **Code or dependency changes not reflected:**
  Force a clean rebuild without cache:
  ```bash
  docker compose build --no-cache
  docker compose up
  ```
- **Inspecting inside a running container:**
  ```bash
  docker exec -it gateway-service sh
  ```

---

## Screenshots

> **Action required before final submission:** Capture and attach screenshots from your local machine showing:
> 1. `docker compose up --build` output with all three services running.
> 2. `docker ps` (or Docker Desktop dashboard) showing `user-service`, `product-service`, and `gateway-service` healthy/up.
> 3. Browser or `curl`/Postman responses from `localhost:3000`, `localhost:3001`, and `localhost:3003`.

<!--
![Docker Compose Up](./screenshots/docker-compose-up.png)
![Docker PS](./screenshots/docker-ps.png)
![Service Responses](./screenshots/service-responses.png)
-->
