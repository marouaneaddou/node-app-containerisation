import express from "express";
import os from 'os';

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`
<html>
  <head>
    <title>Node App</title>
    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        background-color: #111;
        font-family: Arial, sans-serif;
      }

      body {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
      }

      .container {
        text-align: center;
        color: #ff4c4c;
        background-color: #222;
        padding: 40px 60px;
        border-radius: 12px;
        box-shadow: 0 0 20px rgba(255, 76, 76, 0.5);
      }

      h1 {
        font-size: 48px;
        margin-bottom: 20px;
      }

      p {
        font-size: 24px;
        color: #ff9999;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h1>App Name: ${os.hostname().split('-')[0]}</h1>
      <p>ID: ${os.hostname()}</p>
    </div>
  </body>
</html>
`);

});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:3000/`);
});