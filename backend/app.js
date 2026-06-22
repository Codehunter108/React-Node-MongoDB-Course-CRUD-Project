const express = require('express');
const cors = require('cors');
const bodyParser = require('express').json;
const connectDB = require('./Db/db');

const userRouter = require('./router/user_router');
const courseRouter = require('./router/course_router');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(bodyParser());

app.use('/api/users', userRouter);
app.use('/api/courses', courseRouter);

app.get('/', (req, res) => {
    res.json({ message: 'Backend is running' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});