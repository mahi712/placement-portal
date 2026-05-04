# 🐳 Docker Setup Guide - Placement Portal

## Quick Start (Easiest Way)

### 1. **Build & Run with Docker Compose**
```bash
# Open terminal in project directory and run:
docker-compose up -d

# View logs:
docker-compose logs -f

# Stop the container:
docker-compose down
```

**That's it!** Access the app at: **http://localhost:5000**

---

## System Requirements

- ✅ Docker Desktop installed and running
- ✅ Port 5000 available (or change in docker-compose.yml)
- ✅ No Docker Extensions needed - works with Docker Engine only

---

## What's Included

### Files Created

1. **Dockerfile** - Builds your Node.js app into a container
2. **docker-compose.yml** - Orchestrates running the container
3. **.dockerignore** - Excludes unnecessary files from the image (reduces size)

---

## Detailed Commands

### Build the Docker Image
```bash
docker build -t placement-portal:latest .
```
- Creates a Docker image named `placement-portal:latest`
- Image size: ~500MB (slim Node.js + dependencies)

### Run Container Directly (without Docker Compose)
```bash
docker run -d \
  --name placement-portal-app \
  -p 5000:5000 \
  -e NODE_ENV=production \
  -e PORT=5000 \
  --restart unless-stopped \
  placement-portal:latest
```

### View Running Containers
```bash
docker ps
```

### View Container Logs
```bash
docker logs placement-portal-app -f
```

### Stop Container
```bash
docker stop placement-portal-app
docker rm placement-portal-app
```

### Clean Up (Remove Images & Containers)
```bash
# Stop containers
docker-compose down

# Remove unused images
docker image prune -a

# Remove all containers
docker container prune
```

---

## Production Deployment

### Environment Variables
Edit `.env` file before running:
```
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb://mongo:27017/placementdb  # Optional - only if using MongoDB
```

### Enable MongoDB (Optional)
Edit `docker-compose.yml` and uncomment the `mongo` service section:
```yaml
depends_on:
  mongo:
    condition: service_healthy
```

Then run:
```bash
docker-compose up -d
```

---

## Troubleshooting

### Port Already In Use (Port 5000)
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace XXXX with PID)
taskkill /PID XXXX /F

# Or change port in docker-compose.yml:
# - "8080:5000"  # Access at http://localhost:8080
```

### Container Won't Start
```bash
# Check logs
docker-compose logs

# Rebuild image
docker-compose build --no-cache

# Try again
docker-compose up -d
```

### MongoDB Connection Error
- The app works without MongoDB (uses local data.js)
- To enable MongoDB, uncomment the `mongo` service in docker-compose.yml
- Ensure credentials match between docker-compose.yml and .env

### Docker Desktop Not Running
- Open Docker Desktop application
- Wait for it to start completely
- Run `docker ps` to verify

---

## Development vs Production

### Development Mode (Hot Reload)
```yaml
# Uncomment in docker-compose.yml:
volumes:
  - .:/app
  - /app/node_modules
```
- Changes to files are reflected immediately
- Larger image size
- Not recommended for production

### Production Mode (Current Default)
- Image is built once and doesn't change
- Smaller, optimized image
- Faster startup
- Files copied at build time (no live reload)

---

## Image Details

### Base Image
- **node:20-slim** - Lightweight Node.js 20 LTS
- ~500MB total size (much smaller than node:20)

### Health Check
- Runs every 30 seconds
- Verifies app responds on http://localhost:5000
- Auto-restart on failure

### Port Mapping
- **Inside container:** 5000 (set in server.js)
- **Host access:** http://localhost:5000
- Can map to different host port if needed

---

## Useful Docker Commands

```bash
# List all containers
docker ps -a

# Inspect container
docker inspect placement-portal-app

# Get container IP
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' placement-portal-app

# Execute command in running container
docker exec -it placement-portal-app npm list

# Copy file from container
docker cp placement-portal-app:/app/server.js ./server.js

# View resource usage
docker stats placement-portal-app
```

---

## Next Steps

1. ✅ Ensure port 5000 is free
2. ✅ Run `docker-compose up -d`
3. ✅ Open **http://localhost:5000** in browser
4. ✅ Check logs: `docker-compose logs -f`
5. ✅ Stop when done: `docker-compose down`

---

## Support

- **Docker Docs:** https://docs.docker.com
- **Docker Compose:** https://docs.docker.com/compose
- **Node.js in Docker:** https://nodejs.org/en/docs/guides/nodejs-docker-webapp/

---

**Made for beginners - no Docker Extensions required! 🚀**
