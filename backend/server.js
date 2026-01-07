require('dotenv').config();

const express = require('express');
const cors = require('cors');

const register = require('./routes/auth/register');
const login = require('./routes/auth/login');
const courses = require('./routes/courses');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth',register);
app.use('/api/auth',login);
app.use('/api',courses);

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});