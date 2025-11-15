const express = require('express');
const pageRoutes = require('./routes/pageRoutes');

function createApp() {
  const app = express();

  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Routes
  app.use('/', pageRoutes);

  return app;
}

module.exports = createApp;
