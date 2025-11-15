const express = require('express');
const { getPage, isGenerating, startGenerating } = require('../services/pageService');
const { errorPage, homePage, loadingPage } = require('../utils/templates');

const router = express.Router();

// Root page - Introduction to Ariadne
router.get('/', (req, res) => {
  res.type('text/html').send(homePage());
});

// Catch-all route handler for dynamic pages
router.get('*', async (req, res) => {
  const requestPath = req.path;

  // Skip favicon requests
  if (requestPath === '/favicon.ico') {
    return res.status(404).send();
  }

  try {
    const result = await getPage(requestPath);

    // If still generating, show loading page
    if (result.status === 'generating') {
      return res.type('text/html').send(loadingPage(requestPath));
    }

    // Serve the generated HTML
    res.type('text/html').send(result.html);
  } catch (error) {
    console.error(`[ERROR] ${requestPath}:`, error.message);
    res.status(500).type('text/html').send(errorPage(error.message));
  }
});

module.exports = router;
