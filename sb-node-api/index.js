const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// Enable JSON parsing for incoming POST requests
app.use(express.json());

// Basic GET endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: 'Node.js API is running locally!',
    timestamp: new Date().toISOString()
  });
});

// Health check endpoint (useful later for Kubernetes)
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// Sample POST endpoint to test sending data
app.post('/echo', (req, res) => {
  res.json({
    received: req.body
  });
});

app.listen(PORT, (err) => {
  if (err) {
    console.error('Error starting the server:', err);
    process.exit(1);
  }
  console.log(`Server running at http://localhost:${PORT}`);
});