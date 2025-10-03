const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Home route
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Home Page</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          text-align: center;
          padding: 50px;
          background-color: #f0f0f0;
        }
        h1 {
          color: #333;
        }
        p {
          color: #666;
        }
        a {
          color: #007bff;
          text-decoration: none;
        }
        a:hover {
          text-decoration: underline;
        }
      </style>
    </head>
    <body>
      <h1>Welcome to My Home Page</h1>
      <p>This is a simple HTML page served with Node.js and Express in one file.</p>
      <p><a href="/about">Go to About Page</a></p>
    </body>
    </html>
  `);
});

// Example additional route
app.get("/about", (req, res) => {
  res.send("<h1>About Page</h1><p>This is an example about page.</p><p><a href='/'>Back Home</a></p>");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
