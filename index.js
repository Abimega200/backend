const express = require('express');
const connectDB = require('./config/db_config');
require('dotenv').config();

const User = require('./models/user'); 
const userRoutes = require('./routes/users');
connectDB();
const app= express();
app.use(express.json());
app.use('/api/users', userRoutes);
const port = process.env.PORT;
const data = require('./data/sample.json');
const PORT =process.env.PORT;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    const fs = require('fs');
    const path = require('path');
    const user =require('./models/user');
});
