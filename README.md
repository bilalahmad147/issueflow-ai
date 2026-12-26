
# IssueFlow AI

An AI-powered issue management platform designed to
improve bug report quality and streamline software
development workflows.

## Problem Statement

Incomplete bug reports can make software defects
difficult to reproduce and delay their resolution.

IssueFlow AI aims to address this problem through
structured bug reporting, completeness evaluation,
and AI-assisted analysis.

## Planned Features

- User registration and authentication
- Project management
- Bug reporting and issue tracking
- Bug report completeness evaluation
- Keyword-based search
- AI-assisted bug report analysis
- Project analytics

## Planned Technology Stack

- Frontend: React and TypeScript
- Backend: Node.js and Express.js
- Database: PostgreSQL
- ORM: Prisma
- AI: Python and FastAPI
- Testing: Vitest and Playwright
- DevOps: Docker and GitHub Actions

## Architecture

The application will initially follow a modular
monolith architecture.

## Project Status

Under development.

## Author

Bilal Ahmad


## Backend Setup

### Prerequisites

- Node.js (supported LTS version)
- npm
- Git

### Installation

Clone the repository and navigate to the backend:

```bash
cd backend
npm ci
```

### Development

```bash
npm run dev
```

### Type Checking

```bash
npm run typecheck
```

### Production Build

```bash
npm run build
npm start
```

### Health Check

GET http://localhost:3000/health

The endpoint returns HTTP 200 when the API
is running successfully.

The default port is 3000.
