
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("<h1>Hello from Simple CI/CD App 🚀</h1>");
  res.send("<h1>This is only for Testing...</h1>");
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
}

module.exports = app;

