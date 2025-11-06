import express from 'express';
import { verifyUserRoleToken } from '../../middleware/VerifyUserRoleToken';
import { blogController } from '../../controllers/api/blog.controller';
import blogImageUpload from '../../helper/BlogImageUpload';


const blogRouter=express.Router()

// create method [post] for user registration
blogRouter.post('/create-blog', verifyUserRoleToken(["author"]), blogImageUpload.single('blogImage') ,blogController.createBlog);

// get all blogs 
blogRouter.get('/all-blogs', blogController.getAllBlogs);

// get blog details with comments
blogRouter.get('/blog-details/:blogId', blogController.getBlogDetails);

// get blogs by author
blogRouter.get('/author-blogs/:authorId', verifyUserRoleToken(["user"]), blogController.getBlogsByAuthor);

export {blogRouter};