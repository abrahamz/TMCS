# TMCS - Temporal Machine Configuration System

A React-based UI application for exploring Time Machine configurations in a hierarchical tree structure.

## Features

- **Dashboard**: View all top-level Time Machine configurations
- **Configuration Explorer**: Navigate through configuration hierarchies with expandable tree views
- **Part Details**: View detailed information about each part in the configuration

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **RSbuild** - Build tool
- **Material-UI (MUI)** - UI components
- **TanStack Query** - Data fetching and caching
- **React Router** - Navigation

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

1. Start the mock API server (in one terminal):
```bash
npm run start:api
```

2. Start the development server (in another terminal):
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Project Structure

```
TMCS/
├── src/
│   ├── components/       # React components
│   │   ├── Dashboard.tsx
│   │   └── ConfigurationExplorer.tsx
│   ├── hooks/           # Custom React hooks
│   │   ├── useConfigurations.ts
│   │   └── usePart.ts
│   ├── services/        # API services
│   │   └── api.ts
│   ├── types/           # TypeScript types
│   │   └── index.ts
│   ├── App.tsx          # Main app component
│   └── index.tsx        # Entry point
├── server/              # Mock API server
│   └── mock-api.js
├── package.json
├── tsconfig.json
└── rsbuild.config.ts
```

## API Endpoints

The application expects the following API endpoints:

### Get Configurations
- `GET /api/configs/children` - Get root configurations
- `GET /api/configs/children?parentUuid=<uuid>` - Get child configurations

### Get Part Details
- `GET /api/parts/<uuid>` - Get part information

## Data Model

### Configuration
- `uuid`: Unique identifier
- `partUuid`: Reference to Part
- `endUnitSerialNo`: Serial number (nullable)

### Part
- `uuid`: Unique identifier
- `name`: Name of the part
- `version`: Version (nullable)
- `status`: Status of the part
- `unit`: Unit identifier

## License

MIT

