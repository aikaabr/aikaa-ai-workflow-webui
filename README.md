# AI Workflow WebUI

Frontend Web Interface for AI Workflow Backend.

## Overview

This is the web interface for managing AI agent workflows. It connects to the [AI Workflow Backend API](https://github.com/aikaabr/aikaa-ai-workflow).

## Features

- Multi-tenant dashboard (Organizations → Workspaces)
- Agent and Flow management
- Real-time execution streaming
- Usage monitoring
- Platform catalog management

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- TanStack Query
