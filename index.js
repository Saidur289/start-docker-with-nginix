const express = require('express');
const app = express();
const port = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV

app.get('/', (req, res) => {
    res.send(`Hello World from Docker! NODE_ENV: ${NODE_ENV}`);
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});