const express = require('express');
const os = require('os');

const app = express();

const port = 80;
const color = 'blue';
const hostname = os.hostname();

app.get('/', (req, res) => {
  const format = req.query.format;

  if (format === 'json') {
    return res.json({
      color,
      hostname,
    });
  } else {
    return res.send(`COLOR : ${color}, HOSTNAME : ${hostname}`);
  }
});

app.listen(port, () => {
  console.log(`Color API listening on port: ${port}`);
});
