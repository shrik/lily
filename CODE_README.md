# Lily

Personal assistant for a programmer CEO. A desktop application with a Node.js backend server for storing and retrieving personal data across devices (computer and mobile).

## Project Structure

```
lily/
├── backend/          # Node.js backend server
│   ├── src/
│   │   ├── server.js
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── repositories/
│   │   └── middleware/
│   └── package.json
├── desktop/          # Electron desktop application
│   ├── src/
│   │   ├── main.js
│   │   ├── preload.js
│   │   └── renderer/
│   └── package.json
├── CODING_RULES.md   # Coding guidelines and best practices
└── package.json      # Root package.json with convenience scripts
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install all dependencies:
```bash
npm run install:all
```

Or install individually:
```bash
# Root
npm install

# Backend
cd backend
npm install

# Desktop
cd desktop
npm install
```

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Configure your environment variables in `.env`:
```env
PORT=3000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3001
```

4. Start the backend server:
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:3000` by default.

### Desktop App Setup

1. Navigate to the desktop directory:
```bash
cd desktop
```

2. Start the desktop application:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Health Check
- `GET /health` - Check server status

### Data Management
- `GET /api/data/:userId` - Get all data for a user
- `GET /api/data/:userId/:dataId` - Get specific data item
- `POST /api/data/:userId` - Create new data item
- `PUT /api/data/:userId/:dataId` - Update data item
- `DELETE /api/data/:userId/:dataId` - Delete data item

### Example API Usage

```javascript
// Create data
const response = await fetch('http://localhost:3000/api/data/user123', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'My Note',
    content: 'This is my personal note',
    category: 'notes'
  })
});

// Get all data
const data = await fetch('http://localhost:3000/api/data/user123');
```

## Development

### Running Both Services

In separate terminals:

```bash
# Terminal 1: Backend
npm run backend:dev

# Terminal 2: Desktop
npm run desktop:dev
```

## Building for Production

### Backend
The backend is ready for production. Just ensure:
- Set `NODE_ENV=production` in `.env`
- Configure proper CORS origins
- Set up proper security measures

### Desktop App
Build platform-specific installers:

```bash
cd desktop

# macOS
npm run build:mac

# Windows
npm run build:win

# Linux
npm run build:linux
```

## Coding Standards

Please refer to [CODING_RULES.md](./CODING_RULES.md) for detailed coding guidelines and best practices.

## Data Storage

User data is stored in `backend/data/` directory as JSON files. Each user has their own file (`{userId}.json`). This directory is gitignored for privacy.

For production, consider migrating to a proper database (PostgreSQL, MongoDB, etc.).

## Security Notes

- Never commit `.env` files
- Use environment variables for sensitive data
- The backend includes security middleware (helmet, rate limiting)
- CORS is configured to only allow trusted origins
- Desktop app uses context isolation for security

## License

See [LICENSE](./LICENSE) file for details.
