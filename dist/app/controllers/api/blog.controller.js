"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.blogController = void 0;
const blog_model_1 = require("../../models/blog.model");
const blog_repo_1 = require("../../repositories/blog.repo");
const lodash_1 = __importDefault(require("lodash"));
const StatusCode_1 = require("../../helper/StatusCode");
const mongoose_1 = require("mongoose");
class BlogController {
    async createBlog(req, res) {
        try {
            const { title, description } = req.body;
            const authorId = req.user?.id; // Extract author ID from JWT
            const blogImage = req.file ? req.file.path : '';
            const { error } = blog_model_1.BlogSchemaValidate.validate({
                title,
                description,
                blogImage,
                authorId,
            });
            if (error) {
                return res.status(StatusCode_1.StatusCode.BAD_REQUEST).json({
                    success: false,
                    message: error.details[0].message,
                });
            }
            const newBlog = await blog_repo_1.blogRepositories.create({
                title,
                description,
                blogImage,
                authorId,
            });
            if (lodash_1.default.isObject(newBlog) && !lodash_1.default.isEmpty(newBlog)) {
                return res.status(StatusCode_1.StatusCode.CREATED).json({
                    success: true,
                    message: "Blog created successfully",
                    data: newBlog,
                });
            }
            else {
                return res.status(StatusCode_1.StatusCode.BAD_REQUEST).json({
                    success: false,
                    message: "Blog creation failed",
                });
            }
        }
        catch (error) {
            console.log(error);
            return res.status(StatusCode_1.StatusCode.SERVER_ERROR).json({
                success: false,
                message: "Internal server error",
            });
        }
    }
    async getAllBlogs(req, res) {
        try {
            const blogs = await blog_repo_1.blogRepositories.getAll();
            return res.status(StatusCode_1.StatusCode.OK).json({
                success: true,
                message: "Blogs fetched successfully",
                data: blogs,
            });
        }
        catch (error) {
            console.log(error);
            return res.status(StatusCode_1.StatusCode.SERVER_ERROR).json({
                success: false,
                message: "Internal server error",
            });
        }
    }
    async getBlogDetails(req, res) {
        try {
            const { blogId } = req.params;
            const blogDetails = await blog_repo_1.blogRepositories.getBlogDetailsWithComments(blogId);
            if (lodash_1.default.isObject(blogDetails) && !lodash_1.default.isEmpty(blogDetails)) {
                return res.status(StatusCode_1.StatusCode.OK).json({
                    success: true,
                    message: "Blog details fetched successfully",
                    data: blogDetails,
                });
            }
            else {
                return res.status(StatusCode_1.StatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Blog not found",
                });
            }
        }
        catch (error) {
            console.log(error);
            return res.status(StatusCode_1.StatusCode.SERVER_ERROR).json({
                success: false,
                message: "Internal server error",
            });
        }
    }
    async getBlogsByAuthor(req, res) {
        try {
            const { authorId } = req.params;
            // Implementation to get blogs by authorId
            if (!mongoose_1.Types.ObjectId.isValid(authorId)) {
                return res.status(StatusCode_1.StatusCode.BAD_REQUEST).json({ message: "Invalid author ID" });
            }
            const blogs = await blog_repo_1.blogRepositories.getAllBlogsByAuthor(authorId);
            if (!lodash_1.default.isEmpty(blogs) && lodash_1.default.isObject(blogs)) {
                return res.status(StatusCode_1.StatusCode.OK).json({
                    success: true,
                    message: "Blogs fetched successfully",
                    data: blogs,
                });
            }
            else {
                return res.status(StatusCode_1.StatusCode.NOT_FOUND).json({
                    success: false,
                    message: "No blogs found for this author",
                });
            }
        }
        catch (error) {
            console.log(error);
            return res.status(StatusCode_1.StatusCode.SERVER_ERROR).json({
                success: false,
                message: "Internal server error",
            });
        }
    }
}
exports.blogController = new BlogController();
