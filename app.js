const express = require('express');
const app = express();

app.get('/tasks', (req, res) => {
    console.log("✅ /tasks route hit");
  res.json([
    { id: 1, task: "Learn Node.js" },
    { id: 2, task: "Build API" }
  ]);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
