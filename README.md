# Event Capture Backend

A simple event capture backend built with Node.js, TypeScript, Express, and Redis.

## Features

- ✅ TypeScript setup with path aliases
- ✅ Express.js API with route classes
- ✅ Redis connection management
- ✅ Winston logging (production-ready)
- ✅ Docker & Docker Compose support
- ✅ Clean MVC architecture

## Project Structure

```
src/
├── controllers/    # Request handlers
├── routes/        # API routes
├── services/      # Business logic
├── config/        # Configuration
├── utils/         # Utilities
└── index.ts       # Entry point
```

## Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Run Redis (Docker)
docker-compose up -d redis

# Start development server
npm run dev:watch

# Run in watch mode
npm run dev:watch
```

### Docker Development

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## API Endpoints

- `GET /` - API information
- `GET /api/health` - Health check
- `POST /api/events` - Process event

## Environment Variables

```env
# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DB=1

# Logging
LOG_LEVEL=info
NODE_ENV=development
```

## Scripts

- `npm run build` - Build TypeScript
- `npm run start` - Run production build
- `npm run dev` - Run development server
- `npm run dev:watch` - Run with auto-reload
- `npm run clean` - Clean build files

## Tech Stack

- **Runtime**: Node.js 18+
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: Redis
- **Logging**: Winston
- **Container**: Docker & Docker Compose

## License

ISC
