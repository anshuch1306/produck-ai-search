\# Produck AI Search



\*\*An AI-powered research search system that discovers relevant web sources, inspects their content, and extracts focused evidence.\*\*



Produck AI Search helps users move beyond traditional search results by providing a structured workflow for discovering sources, examining their content, and retrieving relevant information.



\## Overview



Research often involves opening multiple websites, navigating lengthy articles, and manually searching for relevant information.



Produck AI Search addresses this problem through a three-stage research workflow:



1\. \*\*Find:\*\* Discover relevant web sources based on a research query.

2\. \*\*Inspect:\*\* Analyze a source and generate a structured content outline.

3\. \*\*Open:\*\* Extract the content of a selected section for focused research.



The system also incorporates source trust evaluation, freshness-based ranking, and prompt-injection detection.



\## Key Features



\- \*\*AI-powered web search:\*\* Discover relevant sources using Tavily.

\- \*\*Relevance-based ranking:\*\* Rank results using search relevance and query matching.

\- \*\*Source trust evaluation:\*\* Estimate source credibility using domain-based heuristics.

\- \*\*Freshness scoring:\*\* Incorporate publication recency into result ranking.

\- \*\*Content inspection:\*\* Extract structured outlines from webpages.

\- \*\*Evidence extraction:\*\* Retrieve individual sections instead of processing entire webpages.

\- \*\*Prompt-injection detection:\*\* Identify suspicious instruction patterns in retrieved content.

\- \*\*Interactive interface:\*\* Search, inspect, and explore sources through a React-based dashboard.



\## Architecture



The project consists of two main components:



\### Frontend



Built with React and Vite, the frontend provides the user interface for:



\- Entering research queries.

\- Viewing ranked search results.

\- Inspecting discovered sources.

\- Exploring content outlines.

\- Opening selected sections.



\### Backend



Built with Node.js and Express, the backend handles:



\- Web search through the Tavily API.

\- Search result ranking.

\- Trust and freshness scoring.

\- Webpage content extraction.

\- Source inspection and section retrieval.

\- Prompt-injection detection.



\### Research Workflow



```text

&#x20;         User Research Query

&#x20;                  |

&#x20;                  v

&#x20;            POST /find

&#x20;                  |

&#x20;                  v

&#x20;         Ranked Web Sources

&#x20;                  |

&#x20;                  v

&#x20;           POST /inspect

&#x20;                  |

&#x20;                  v

&#x20;         Structured Outline

&#x20;                  |

&#x20;                  v

&#x20;             POST /open

&#x20;                  |

&#x20;                  v

&#x20;         Extracted Evidence

```



\## Technology Stack



| Component | Technologies |

|---|---|

| Frontend | React 19, Vite |

| Styling | Tailwind CSS 4 |

| HTTP Client | Axios |

| Backend | Node.js, Express 5 |

| Web Search | Tavily API |

| HTML Parsing | Cheerio |

| Development | Git, GitHub, Nodemon |



\## API Endpoints



The backend exposes three primary endpoints using the `agent-search/1` contract.



| Endpoint | Method | Description |

|---|---|---|

| `/find` | POST | Discover and rank relevant sources |

| `/inspect` | POST | Retrieve a webpage's structured content outline |

| `/open` | POST | Extract a selected content section |



Additional endpoints:



\- `GET /` — Backend service status.

\- `GET /health` — Health check.



\## Getting Started



\### Prerequisites



\- Node.js

\- npm

\- Tavily API key



\### 1. Clone the repository



```bash

git clone https://github.com/anshuch1306/produck-ai-search.git

cd produck-ai-search

```



\### 2. Set up the backend



```bash

cd backend

npm install

```



Create a `.env` file inside the backend directory:



```env

TAVILY\_API\_KEY=your\_tavily\_api\_key

PORT=3000

```



Start the backend:



```bash

npm run dev

```



The backend runs at:



`http://localhost:3000`



\### 3. Set up the frontend



Open a separate terminal:



```bash

cd frontend

npm install

npm run dev

```



Vite displays the local frontend URL in the terminal, usually:



`http://localhost:5173`



Keep both development servers running while using the application.



\## Project Structure



```text

produck-ai-search/

│

├── backend/

│   ├── routes/

│   ├── services/

│   ├── utils/

│   ├── server.js

│   └── README.md

│

├── frontend/

│   ├── public/

│   ├── src/

│   ├── index.html

│   ├── package.json

│   └── README.md

│

└── README.md

```



\## Scoring and Safety



The backend uses a weighted ranking approach combining:



\- Tavily search relevance.

\- Query relevance.

\- Domain-based trust estimation.

\- Publication freshness.



It also includes pattern-based prompt-injection detection for retrieved webpage content.



These mechanisms are heuristic safeguards and do not guarantee source accuracy or complete protection against prompt injection.



\## Development



Contributions, suggestions, and improvements are welcome.



For component-specific setup and implementation details, see:



\- \*\*\[Backend Documentation](backend/README.md)\*\*

\- \*\*\[Frontend Documentation](frontend/README.md)\*\*



\---



\*\*Produck AI Search\*\*  

\*Making web research more structured, focused, and efficient.\*

