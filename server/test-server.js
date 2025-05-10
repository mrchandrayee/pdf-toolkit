// Simple test server
const express = require('express');
const app = express();
const PORT = 5000;

// Simple route
app.get('/', (req, res) => {
  res.send('Test server running on port 5000');
});

// Start server with error handling
app.listen(PORT, () => {
  console.log(`Test server running on port ${PORT}`);
}).on('error', (err) => {
  console.error(`Error starting server: ${err.message}`);
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Try a different port.`);
  }
});