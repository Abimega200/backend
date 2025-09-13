const express = require('express');
const connectDB = require('./config/db_config');
require('dotenv').config();
const app = express();
const User = require('./models/user'); 
connectDB();


const port = process.env.PORT;
const data = require('./data/sample.json');

app.get('/sample', (req, res) => {
    res.send(data);
});

app.get('/method', (req, res) => {
    res.json(data);
});


const PORT =process.env.PORT;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
