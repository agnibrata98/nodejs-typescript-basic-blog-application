import express from 'express';
import { verifyUserRoleToken } from '../../middleware/VerifyUserRoleToken';
import { commentController } from '../../controllers/api/comment.controller';


const commentRouter=express.Router()

// create method [post] for user registration
commentRouter.post('/create-comment/:blogId', verifyUserRoleToken(["user","author"]) ,commentController.createComment);

// get all blogs 
// commentRouter.get('/all-blogs', blogController.getAllBlogs);

// create method [post] for user login
// userRouter.post('/login',authController.login);

export {commentRouter};