"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.blogRouter = void 0;
const express_1 = __importDefault(require("express"));
const VerifyUserRoleToken_1 = require("../../middleware/VerifyUserRoleToken");
const blog_controller_1 = require("../../controllers/api/blog.controller");
const BlogImageUpload_1 = __importDefault(require("../../helper/BlogImageUpload"));
const blogRouter = express_1.default.Router();
exports.blogRouter = blogRouter;
// create method [post] for user registration
blogRouter.post('/create-blog', (0, VerifyUserRoleToken_1.verifyUserRoleToken)(["author"]), BlogImageUpload_1.default.single('blogImage'), blog_controller_1.blogController.createBlog);
// get all blogs 
blogRouter.get('/all-blogs', blog_controller_1.blogController.getAllBlogs);
// get blog details with comments
blogRouter.get('/blog-details/:blogId', blog_controller_1.blogController.getBlogDetails);
// get blogs by author
blogRouter.get('/author-blogs/:authorId', (0, VerifyUserRoleToken_1.verifyUserRoleToken)(["user"]), blog_controller_1.blogController.getBlogsByAuthor);
