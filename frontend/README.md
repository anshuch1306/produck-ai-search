# Produck AI Search — Frontend

The frontend of **Produck AI Search** is a React-based interface for searching, inspecting, and extracting relevant information from web sources.

It communicates with the backend API to display search results, source outlines, and extracted content.

## Features

- **Research Search:** Submit a query and retrieve relevant web sources.
- **Source Discovery:** View discovered sources with their titles and URLs.
- **Source Inspection:** Inspect a source to retrieve its content outline.
- **Evidence Extraction:** Open individual content sections and view extracted text.
- **Freshness Filtering:** Filter research results using available freshness options.
- **Source Information:** View source-related information returned by the backend.
- **Interactive Interface:** Navigate search results and inspect sources through a React interface.

## Tech Stack

- React 19
- Vite
- Tailwind CSS 4
- Axios
- Lucide React

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── App.jsx
│   ├── assets/
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### 1. Install dependencies

Navigate to the frontend directory:

```bash
cd frontend
npm install
```

### 2. Start the development server

```bash
npm run dev
```

Vite starts the frontend development server. Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

### 3. Start the backend

The frontend requires the backend API to be running.

In a separate terminal:

```bash
cd backend
npm install
npm run dev
```

The backend runs on:

```text
http://localhost:3000
```

## Backend API Integration

The frontend communicates with these backend endpoints:

| Endpoint | Method | Purpose |
|---|---|---|
| `/find` | POST | Search for relevant web sources |
| `/inspect` | POST | Retrieve a source's content outline |
| `/open` | POST | Extract the content of a selected section |

The API uses the contract version:

```text
agent-search/1
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the frontend for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint checks |

## How It Works

1. The user enters a research query.
2. The frontend sends the query to the backend.
3. Search results are displayed in the interface.
4. The user can inspect individual sources.
5. The frontend displays the outline returned by the backend.
6. The user opens a selected section to retrieve its extracted content.

## Related Component

The frontend works together with the Produck AI Search backend, which handles web search, source inspection, content extraction, and result ranking.

