import express from 'express';
import Post from '../models/post.js';

const router = express.Router();

router.get('/getPosts', async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;