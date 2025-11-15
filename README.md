# 🧵 Ariadne

**Ariadne** is an LLM-powered web application that automatically generates and caches HTML pages for any URL path you visit.

## How It Works

1. Visit any URL path (e.g., `/about`, `/contact`, `/blog/my-post`)
2. If the page doesn't exist, Ariadne generates relevant HTML using Claude (Anthropic's LLM)
3. The generated page is permanently cached in SQLite
4. Future visits to the same path serve the cached HTML instantly (no LLM call)

## Features

- ✨ AI-generated content for any path
- ⚡ Instant serving after first generation
- 🎨 Unique styling for each page
- 💾 Permanent caching in SQLite
- 📦 Industry-standard project structure
- 🚫 Error handling for failed API calls
- 🔄 Zero configuration needed

## Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Add your Anthropic API key to `.env`:
   ```
   ANTHROPIC_API_KEY=your_key_here
   ```

## Usage

Start the server:
```bash
npm start
```

Visit http://localhost:3000 in your browser.

Then navigate to any path you can imagine:
- http://localhost:3000/about
- http://localhost:3000/contact
- http://localhost:3000/products/widgets
- http://localhost:3000/whatever/you/want

## Tech Stack

- **Express.js** - Web server
- **SQLite** (better-sqlite3) - Persistent caching
- **Anthropic API** - LLM for HTML generation
- **Node.js** - Runtime

## Project Structure

```
ariadne/
├── index.js                      # Application entry point
├── src/
│   ├── app.js                    # Express app configuration
│   ├── config/
│   │   ├── anthropic.js          # Anthropic API client
│   │   └── database.js           # SQLite database setup
│   ├── routes/
│   │   └── pageRoutes.js         # Route handlers
│   ├── services/
│   │   └── pageService.js        # Page generation & caching logic
│   └── utils/
│       └── templates.js          # HTML templates (home, error)
├── package.json                  # Dependencies
├── .env                          # API key (not committed)
├── .gitignore                    # Git ignore rules
├── pages.db                      # SQLite database (auto-created)
└── README.md                     # This file
```

## How Caching Works

- First visit to `/login`: LLM generates HTML → saves to database → serves page (~2-3 seconds)
- Second visit to `/login`: Serves cached HTML from database → instant response (~5ms)
- Each unique path is cached independently and permanently

## Error Handling

If the LLM API call fails (network issues, rate limits, etc.), Ariadne displays a friendly error page with the error message.