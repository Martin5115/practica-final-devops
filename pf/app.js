const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hola Mundo - Practica Final DevOps</title>
  <style>
    body { font-family: Arial, sans-serif; display: flex; justify-content: center;
           align-items: center; height: 100vh; margin: 0; background: #0db7ed; color: #fff; text-align: center; }
    h1 { font-size: 3rem; margin-bottom: 0.5rem; }
  </style>
</head>
<body>
  <div>
    <h1>¡Hola Mundo desde DevOps! 🚀</h1>
    <p>Práctica Final DevOps - CI/CD con GitHub Actions - Martin Gomez</p>
  </div>
</body>
</html>`);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
