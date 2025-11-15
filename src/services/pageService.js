const { getDatabase } = require('../config/database');
const anthropic = require('../config/anthropic');

/**
 * Generate HTML using Anthropic API
 * @param {string} requestPath - The URL path to generate content for
 * @returns {Promise<string>} Generated HTML
 */
async function generateHTML(requestPath) {
  const prompt = `You are a creative web designer. Generate a COMPLETELY UNIQUE, fully self-contained HTML page for the path: "${requestPath}".

CRITICAL REQUIREMENTS:
- Every page must be 100% different - unique layout, colors, fonts, structure, and design philosophy
- Include ALL CSS in a <style> tag - make it wildly creative and fitting for the path theme
- Use completely different design approaches: minimalist, maximalist, brutalist, glassmorphism, cyberpunk, retro, etc.
- Vary everything: typography, color schemes, layouts (grid, flexbox, asymmetric), backgrounds (gradients, patterns, solid)
- Create substantial, realistic content that matches the path context
- Use semantic HTML5 with creative structure
- Make each page feel like it was designed by a different person with a different aesthetic
- NO shared patterns, NO default styles, NO repeated design elements
- Be bold, experimental, and surprising with each design
- Return ONLY valid HTML, no explanations or markdown

Path: ${requestPath}`;

  const message = await anthropic.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 16000,
    messages: [
      {
        role: 'user',
        content: prompt
      }
    ]
  });

  // Extract HTML from response
  let html = message.content[0].text.trim();

  // Clean up if the response is wrapped in markdown code blocks
  html = html.replace(/^```html\n?/, '').replace(/\n?```$/, '');

  return html;
}

// Track pages currently being generated
const generatingPages = new Set();

/**
 * Get page from cache or start generating
 * @param {string} path - The URL path
 * @returns {Promise<Object>} Object with status and html
 */
async function getPage(path) {
  const db = getDatabase();

  // Check if page exists in database
  const stmt = db.prepare('SELECT html FROM pages WHERE path = ?');
  const cached = stmt.get(path);

  if (cached) {
    console.log(`[CACHE HIT] ${path}`);
    return { status: 'ready', html: cached.html };
  }

  // Check if currently generating
  if (generatingPages.has(path)) {
    console.log(`[STILL GENERATING] ${path}`);
    return { status: 'generating' };
  }

  // Start generating
  console.log(`[GENERATING] ${path}`);
  generatingPages.add(path);

  // Generate in background (non-blocking)
  generateHTML(path)
    .then(html => {
      // Save to database
      const insertStmt = db.prepare('INSERT INTO pages (path, html) VALUES (?, ?)');
      insertStmt.run(path, html);
      console.log(`[CACHED] ${path}`);
      generatingPages.delete(path);
    })
    .catch(error => {
      console.error(`[GENERATION FAILED] ${path}:`, error.message);
      generatingPages.delete(path);
    });

  return { status: 'generating' };
}

module.exports = {
  generateHTML,
  getPage
};
