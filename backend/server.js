const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('E-Learning Backend Running');
});

app.get('/courses', (req, res) => {
  res.json([
    "AWS Cloud",
    "Docker",
    "Linux"
  ]);
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});