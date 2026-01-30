import express from "express";
import os from 'os';

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`
    <html>
        <head>
          <title>App Example</title>
        </head>
        <style>
        * {
            margin: 0;
            padding: 0;
            background-color: black;
        }

        h1 {
            color: red;
            font-size: 50px;
            transform: translate(-50%, -50%);
            top: 50%;
            left: 50%;
            font-weight: bold;
            position: absolute;
        }
    </style>
        <body>
          <h1>Welcome to app name ${os.hostname()}</h1>
        </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:3000/`);
});