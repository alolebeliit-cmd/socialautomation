# Deployment Guide for Social Automation SaaS

This guide explains how to deploy the Social Automation SaaS to a production environment.

## Prerequisites
- A virtual private server (VPS) or cloud instance (e.g., AWS EC2, DigitalOcean Droplet)
- Docker and Docker Compose installed
- A registered domain name
- Node.js >= 20.x

## Environment Variables
Before deploying, make sure to set up your production environment variables.
1. Copy `.env.example` to `.env`.
2. Fill in the values for the database URL, Redis host, OAuth credentials, and Stripe keys.
3. **CRITICAL:** Ensure `TOKEN_ENCRYPTION_KEY` is a securely generated 32-byte hex string.

## Docker Setup
The project includes a `docker-compose.yml` for infrastructure (PostgreSQL and Redis).
You can also build the application images using a Dockerfile.

### Running Infrastructure
```bash
docker-compose up -d
```

## CI/CD with GitHub Actions
The project is configured to use GitHub Actions for continuous integration and deployment.
1. Navigate to your repository settings on GitHub.
2. Add the necessary secrets (e.g., `DOCKER_USERNAME`, `DOCKER_PASSWORD`, `SERVER_SSH_KEY`).
3. On every push to the `main` branch, the CI/CD pipeline will build the Turborepo projects, run tests, build Docker images, and deploy to your server.

## Database Migrations
Run Prisma migrations in production:
```bash
cd packages/database
npx prisma migrate deploy
```

## Scaling
- **Web App:** Next.js can be deployed to Vercel or run as a standalone Node.js server.
- **API/Workers:** NestJS API and BullMQ workers should be scaled horizontally. Ensure they all connect to the same Redis instance.
