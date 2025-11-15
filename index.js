const createApp = require('./src/app');
const { initDatabase } = require('./src/config/database');

const PORT = process.env.PORT || 3000;

// Initialize database
initDatabase();

// Create and start server
const app = createApp();

app.listen(PORT, () => {
  console.log(`🚀 Ariadne server running on http://localhost:${PORT}`);
  console.log(`📝 Visit any path to generate HTML on-demand`);
  console.log(`💾 All pages are cached in SQLite`);
});
