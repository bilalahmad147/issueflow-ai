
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

### Available HTTP endpoints

Base URL: `http://localhost:3000` (default local port).

| Method | Path | Expected status |
| --- | --- | --- |
| GET | /health | 200 |
| GET | /api/issues | 200 (including an empty collection) |
| GET | /api/issues/:id | 200 if found, 404 otherwise |

Responses use the existing JSON envelope: success, message and data.
A missing report returns success: false, message: "Report not found",
and data: null. An empty collection returns success: true and data: [].

Reports are stored in memory. A fresh server starts with no reports.
Running the issue demo in another process does not populate the server.
HTTP creation, updates, deletion and filtering are planned for later work.

### Verification

Run these commands from the repository root in PowerShell.

```powershell
cd backend
npm ci
npm run typecheck
npm test
```

`npm test` builds the backend, runs the existing issue service assertions
and starts a temporary local server for five HTTP tests. The tests cover
health, empty and populated lists, a missing ID and a successful lookup
by ID. Test reports exist only in the test process.

### Postman checks

After `npm test`, run `npm start` in the backend directory. Send these
GET requests in Postman with no request body.

| URL | Expected response on a fresh server |
| --- | --- |
| `http://localhost:3000/health` | 200 with `data.status` equal to `"healthy"` |
| `http://localhost:3000/api/issues` | 200 with `data: []` |
| `http://localhost:3000/api/issues/123` | 404 with `success: false` and `data: null` |

To test a successful lookup manually, stop the server with Ctrl+C.
Run this optional PowerShell example from `backend` after the build.
It creates one temporary report in the same process as the server.

```powershell
@'
import { createReport } from "./dist/modules/issues/issue.service.js";
await createReport({
    title: "Login button is unresponsive",
    description: "Clicking the button has no effect.",
    priority: "high"
});
await import("./dist/server.js");
'@ | node --input-type=module
```

Send `GET http://localhost:3000/api/issues` again. Copy `data[0].id`,
replace `123` in the last URL with that ID and send the request.
Expect 200 and the same report in `data`. Stop with Ctrl+C to discard it.
