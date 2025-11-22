import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

import getPosts from './routes/getPosts.js';
import addPost from './routes/addPost.js';
import deletePost from './routes/deletePost.js';
import updatePost from './routes/updatePost.js';

dotenv.config();

const app = express();

app.use(express.json());

app.use(getPosts);
app.use(addPost);
app.use(deletePost);
app.use(updatePost);

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

