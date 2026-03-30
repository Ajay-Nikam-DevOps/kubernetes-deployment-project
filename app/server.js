const express = require("express");
const app = express();
const PORT = 3000;

// Simple GET endpoint
app.get("/", (req, res) => {
  res.send(`
    <html>
      <head><title>DevOps Environment | Green</title></head>
      <body>
        <h1>DevOps Deployment Dashboard</h1>
        <p>Green Environment is running successfully!</p>
      </body>
    </html>
  `);
});

// Listen on all network interfaces (0.0.0.0)
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
