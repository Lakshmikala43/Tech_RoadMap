const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    application: 'Fresher Engineer Roadmap Platform',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Fallback route serving index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`[FresherRoadmap Server] Running on http://localhost:${PORT}`);
  });
}

module.exports = app;
