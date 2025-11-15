/**
 * Generate error page HTML
 * @param {string} message - Error message to display
 * @returns {string} HTML content
 */
function errorPage(message) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Error</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      max-width: 800px;
      margin: 50px auto;
      padding: 20px;
      background: #f5f5f5;
    }
    .container {
      background: white;
      padding: 40px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    h1 { color: #e74c3c; }
    .error {
      background: #fee;
      border: 1px solid #fcc;
      color: #c33;
      padding: 20px;
      border-radius: 4px;
      margin: 20px 0;
    }
    a {
      color: #3498db;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Error</h1>
    <div class="error">
      <p><strong>Something went wrong:</strong></p>
      <p>${message}</p>
    </div>
    <p><a href="/">Go to homepage</a></p>
  </div>
</body>
</html>`;
}

/**
 * Generate homepage HTML
 * @returns {string} HTML content
 */
function homePage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ariadne - AI-Powered Web Generator</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: #0a0a0f;
      color: #fff;
      overflow-x: hidden;
      min-height: 100vh;
    }

    .gradient-bg {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3), transparent 50%),
                  radial-gradient(circle at 80% 80%, rgba(236, 72, 153, 0.3), transparent 50%),
                  radial-gradient(circle at 40% 80%, rgba(59, 130, 246, 0.3), transparent 50%);
      z-index: 0;
    }

    .container {
      position: relative;
      z-index: 1;
      max-width: 1200px;
      margin: 0 auto;
      padding: 60px 20px;
    }

    .hero {
      text-align: center;
      margin-bottom: 80px;
    }

    .logo {
      font-size: 72px;
      margin-bottom: 20px;
      animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }

    h1 {
      font-size: 4rem;
      font-weight: 800;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 20px;
      line-height: 1.2;
    }

    .tagline {
      font-size: 1.5rem;
      color: #a0a0b0;
      margin-bottom: 40px;
    }

    .cta-group {
      display: flex;
      gap: 20px;
      justify-content: center;
      flex-wrap: wrap;
      margin-bottom: 60px;
    }

    .cta-button {
      padding: 16px 40px;
      font-size: 1.1rem;
      font-weight: 600;
      border: none;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      display: inline-block;
    }

    .cta-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
    }

    .cta-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 15px 40px rgba(102, 126, 234, 0.6);
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 30px;
      margin-bottom: 60px;
    }

    .card {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      padding: 30px;
      transition: all 0.3s ease;
    }

    .card:hover {
      transform: translateY(-5px);
      border-color: rgba(102, 126, 234, 0.5);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    }

    .card-icon {
      font-size: 3rem;
      margin-bottom: 15px;
      display: block;
    }

    .card h3 {
      font-size: 1.5rem;
      margin-bottom: 10px;
      color: #fff;
    }

    .card p {
      color: #a0a0b0;
      line-height: 1.6;
    }

    .demo-links {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      padding: 40px;
      margin-bottom: 60px;
    }

    .demo-links h2 {
      font-size: 2rem;
      margin-bottom: 30px;
      text-align: center;
    }

    .link-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
    }

    .demo-link {
      background: rgba(102, 126, 234, 0.1);
      border: 1px solid rgba(102, 126, 234, 0.3);
      padding: 20px;
      border-radius: 12px;
      text-align: center;
      color: #667eea;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .demo-link:hover {
      background: rgba(102, 126, 234, 0.2);
      border-color: rgba(102, 126, 234, 0.6);
      transform: scale(1.05);
    }

    .footer {
      text-align: center;
      color: #666;
      padding: 40px 0;
    }

    @media (max-width: 768px) {
      h1 { font-size: 2.5rem; }
      .tagline { font-size: 1.2rem; }
      .card-icon { font-size: 2rem; }
    }
  </style>
</head>
<body>
  <div class="gradient-bg"></div>

  <div class="container">
    <div class="hero">
      <div class="logo">🧵</div>
      <h1>Ariadne</h1>
      <p class="tagline">AI-powered infinite web. Every path creates a unique universe.</p>
    </div>

    <div class="grid">
      <div class="card">
        <span class="card-icon">✨</span>
        <h3>Infinite Pages</h3>
        <p>Type any URL path and watch AI generate a complete, fully-styled webpage instantly.</p>
      </div>

      <div class="card">
        <span class="card-icon">🎨</span>
        <h3>Unique Designs</h3>
        <p>Every page has its own personality—different layouts, colors, and aesthetics.</p>
      </div>

      <div class="card">
        <span class="card-icon">⚡</span>
        <h3>Lightning Cache</h3>
        <p>First visit generates, every visit after serves instantly from SQLite.</p>
      </div>
    </div>

    <div class="demo-links">
      <h2>Try These Paths</h2>
      <div class="link-grid">
        <a href="/about" class="demo-link">About</a>
        <a href="/contact" class="demo-link">Contact</a>
        <a href="/portfolio" class="demo-link">Portfolio</a>
        <a href="/blog" class="demo-link">Blog</a>
        <a href="/products" class="demo-link">Products</a>
        <a href="/team" class="demo-link">Team</a>
        <a href="/pricing" class="demo-link">Pricing</a>
        <a href="/dashboard" class="demo-link">Dashboard</a>
        <a href="/docs" class="demo-link">Docs</a>
        <a href="/coffee" class="demo-link">Coffee</a>
        <a href="/space" class="demo-link">Space</a>
        <a href="/mystery" class="demo-link">Mystery</a>
      </div>
      <p style="text-align: center; margin-top: 30px; color: #a0a0b0;">
        Or type any path in the URL bar: <code style="background: rgba(255,255,255,0.1); padding: 4px 8px; border-radius: 4px;">/your/imagination/here</code>
      </p>
    </div>

    <div class="footer">
      <p>Powered by Claude • Built with Express & SQLite</p>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Generate loading page HTML with auto-refresh
 * @param {string} path - The path being generated
 * @returns {string} HTML content
 */
function loadingPage(path) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="refresh" content="2">
  <title>Generating ${path}...</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
    }

    .loader-container {
      text-align: center;
      max-width: 500px;
      padding: 40px;
    }

    .spinner {
      width: 80px;
      height: 80px;
      margin: 0 auto 30px;
      border: 4px solid rgba(255, 255, 255, 0.3);
      border-top: 4px solid white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    h1 {
      font-size: 2rem;
      margin-bottom: 15px;
      font-weight: 600;
    }

    .path {
      font-family: 'Courier New', monospace;
      background: rgba(255, 255, 255, 0.2);
      padding: 8px 16px;
      border-radius: 8px;
      display: inline-block;
      margin-bottom: 20px;
      font-size: 1.1rem;
    }

    p {
      font-size: 1.1rem;
      opacity: 0.9;
      line-height: 1.6;
    }

    .dots {
      display: inline-block;
      animation: dots 1.5s steps(4, end) infinite;
    }

    @keyframes dots {
      0%, 20% { content: '.'; }
      40% { content: '..'; }
      60%, 100% { content: '...'; }
    }

    .disclaimer {
      margin-top: 30px;
      padding: 15px;
      background: rgba(255, 255, 255, 0.15);
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.3);
      font-size: 0.85rem;
      line-height: 1.5;
    }

    .disclaimer strong {
      display: block;
      margin-bottom: 5px;
      font-size: 0.9rem;
    }
  </style>
</head>
<body>
  <div class="loader-container">
    <div class="spinner"></div>
    <h1>Generating Your Page</h1>
    <div class="path">${path}</div>
    <p>Our AI is crafting a unique webpage just for you<span class="dots">...</span></p>
    <p style="margin-top: 20px; font-size: 0.9rem; opacity: 0.7;">This usually takes ~30 seconds</p>

    <div class="disclaimer">
      <strong>⚠️ AI-Generated Content</strong>
      This page is generated by AI and may contain inaccurate or fictional information. Content should not be considered factual or authoritative.
    </div>
  </div>
</body>
</html>`;
}

module.exports = {
  errorPage,
  homePage,
  loadingPage
};
