require('dotenv').config()
const express = require('express');

const app = express();

const port = process.env.PORT || 3000;

app.get('/', (req, res) => {    //req -> request , res -> response
  res.send('Hello World!');
});

app.get('/login', (req, res) => {
    res.send("Please login.")
});

app.get('/home', (req, res) => {
    res.send("You are in the home page currently");
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});