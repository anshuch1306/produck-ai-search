\# Produck AI Search — Backend



The backend powers Produck AI Search, a research-oriented search system designed to discover relevant web sources, rank them using multiple signals, inspect webpage structures, and extract specific content sections.



\## Features



\- \*\*Web Search:\*\* Uses the Tavily Search API to discover relevant sources.

\- \*\*Relevance Ranking:\*\* Combines search-engine relevance with query-to-content matching.

\- \*\*Trust Scoring:\*\* Assigns heuristic trust scores based on source domains.

\- \*\*Freshness Scoring:\*\* Uses exponential decay based on publication dates, with a 90-day decay constant.

\- \*\*Website Inspection:\*\* Fetches webpages and generates structured content outlines.

\- \*\*Section-Level Extraction:\*\* Extracts requested webpage sections using slice IDs.

\- \*\*Prompt-Injection Detection:\*\* Detects suspicious instruction patterns in search results and extracted content.

\- \*\*URL Validation:\*\* Validates URLs before fetching webpage content.



\## Tech Stack



\- Node.js

\- Express.js

\- Tavily Search API

\- Cheerio

\- JavaScript (CommonJS)



\## Project Structure



```text

backend/

├── routes/

│   ├── find.routes.js

│   ├── inspect.routes.js

│   └── open.routes.js

├── services/

│   └── tavily.service.js

├── utils/

│   ├── extract-content.js

│   ├── freshness-score.js

│   ├── injection-detector.js

│   ├── trust-score.js

│   └── url-validator.js

├── server.js

├── package.json

└── .env

```



\## Getting Started



\### Prerequisites



\- Node.js

\- npm

\- Tavily API key



\### Installation



Clone the repository and navigate to the backend directory:



```bash

cd backend

npm install

```



\### Environment Variables



Create a `.env` file inside the backend directory:



```env

TAVILY\_API\_KEY=your\_tavily\_api\_key

PORT=3000

```



Never commit your actual API key.



\### Run the Development Server



```bash

npm run dev

```



The backend runs at:



`http://localhost:3000`



\### Available Scripts



| Command | Description |

|---|---|

| `npm run dev` | Start development server using Nodemon |

| `npm start` | Start production server |

| `npm test` | Run Node.js tests |



\## API Endpoints



All POST requests use the contract:



`agent-search/1`



\### 1. POST /find



Discovers and ranks web sources for a research query.



\*\*Request:\*\*



```json

{

&#x20; "contract": "agent-search/1",

&#x20; "query": "Latest developments in AI agents",

&#x20; "freshness": null

}

```



Supported freshness filters: `day`, `week`, `month`, `year`, or `null`.



\*\*Response structure:\*\*



```json

{

&#x20; "results": \[

&#x20;   {

&#x20;     "url": "https://example.com/article",

&#x20;     "title": "Example Article",

&#x20;     "date": "2026-12-20",

&#x20;     "trust": 0.8,

&#x20;     "why": "Relevant search result snippet"

&#x20;   }

&#x20; ],

&#x20; "warnings": \[]

}

```



The example values are illustrative.



\### Ranking Methodology



The final ranking score combines four signals:



```text

Final Score =

&#x20;   (Tavily Relevance × 0.45) +

&#x20;   (Query Relevance × 0.20) +

&#x20;   (Trust Score × 0.15) +

&#x20;   (Freshness Score × 0.20)

```



\*\*Query Relevance:\*\*

\- Matches query terms against the source title and content.

\- Title matches receive a weight of 70%.

\- Content matches receive a weight of 30%.



\*\*Trust Score:\*\*

\- Uses domain-based heuristic categories.

\- Scores are assigned according to configured domain lists and domain patterns.



\*\*Freshness Score:\*\*

\- Uses exponential decay based on publication age.

\- Uses a 90-day decay constant.

\- Older content receives a lower score.



\### 2. POST /inspect



Fetches a webpage, removes common non-content HTML elements, and generates a structured outline.



\*\*Request:\*\*



```json

{

&#x20; "contract": "agent-search/1",

&#x20; "url": "https://example.com/article",

&#x20; "query": "Research topic"

}

```



\*\*Response structure:\*\*



```json

{

&#x20; "outline": \[

&#x20;   {

&#x20;     "slice\_id": "slice\_1",

&#x20;     "kind": "section",

&#x20;     "title": "Introduction",

&#x20;     "tokens": 120

&#x20;   }

&#x20; ],

&#x20; "warnings": \[]

}

```



The outline is limited to 40 sections.



\### 3. POST /open



Extracts a specific section identified by its slice ID.



\*\*Request:\*\*



```json

{

&#x20; "contract": "agent-search/1",

&#x20; "url": "https://example.com/article",

&#x20; "slice\_id": "slice\_1"

}

```



\*\*Response structure:\*\*



```json

{

&#x20; "slice\_id": "slice\_1",

&#x20; "kind": "section",

&#x20; "title": "Introduction",

&#x20; "content": "Extracted section content...",

&#x20; "date": null,

&#x20; "warnings": \[]

}

```



\## Health Checks



| Endpoint | Purpose |

|---|---|

| `GET /` | Backend service status |

| `GET /health` | Health check |



\## Current Limitations



\- Webpage extraction uses raw HTML fetching and does not currently execute JavaScript.

\- Some websites may block automated requests.

\- Trust scoring is heuristic and does not independently verify source credibility.

\- Prompt-injection detection uses pattern matching and is not a complete security guarantee.

\- Multi-hop research synthesis is not currently implemented.



\## License



Add the applicable project license before distributing the project.

