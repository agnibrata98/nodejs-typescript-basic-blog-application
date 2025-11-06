import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import { db } from './app/config/db';


const app = express();
const port = process.env.PORT || 8000;


app.use(express.json());

import { authRouter } from './app/routers/api/auth.routes';
app.use('/api/auth', authRouter);

import { userRouter } from './app/routers/api/user.routes';
app.use('/api/user', userRouter);

import { blogRouter } from './app/routers/api/blog.routes';
app.use('/api/blog', blogRouter);

import { commentRouter } from './app/routers/api/comment.routes';
app.use('/api/comment', commentRouter);

db.then(() => {
    app.listen(process.env.PORT, () => console.log(`Server is listening on port http://localhost:${process.env.PORT}`))
});