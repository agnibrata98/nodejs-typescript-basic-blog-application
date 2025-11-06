import { Request, Response } from 'express';
import { BlogSchemaValidate } from '../../models/blog.model';
import { blogRepositories } from '../../repositories/blog.repo';
import _ from 'lodash';
import { StatusCode } from '../../helper/StatusCode';
import { Types } from 'mongoose';
import { BlogDetailsResponseInterface, CreateBlogResponseInterface, GetAllBlogsResponseInterface, GetBlogByAuthorResponseInterface } from '../../interface/response.interface';

class BlogController {
    async createBlog(req: Request, res: Response) : Promise<Response<CreateBlogResponseInterface>> {
        try {
            const { title, description } = req.body;
            const authorId = (req as any).user?.id; // Extract author ID from JWT

            const blogImage = req.file ? req.file.path : '';

            const { error } = BlogSchemaValidate.validate({
                title,
                description,
                blogImage,
                authorId,
            });

            if (error) {
                return res.status(StatusCode.BAD_REQUEST).json({
                    success: false,
                    message: error.details[0].message,
                });
            }

            const newBlog = await blogRepositories.create({
                title,
                description,
                blogImage,
                authorId,
            })

            if (_.isObject(newBlog) && !_.isEmpty(newBlog)) {
                return res.status(StatusCode.CREATED).json({
                    success: true,
                    message: "Blog created successfully",
                    data: newBlog,
                });
            } else {
                return res.status(StatusCode.BAD_REQUEST).json({
                    success: false,
                    message: "Blog creation failed",
                });
            }
        } catch (error) {
            console.log(error);
            return res.status(StatusCode.SERVER_ERROR).json({
                success: false,
                message: "Internal server error",
            });
        }
    }

    async getAllBlogs(req: Request, res: Response): Promise<Response<GetAllBlogsResponseInterface>> {
        try {
            const blogs = await blogRepositories.getAll();
            return res.status(StatusCode.OK).json({
                success: true,
                message: "Blogs fetched successfully",
                data: blogs,
            });
        } catch (error) {
            console.log(error);
            return res.status(StatusCode.SERVER_ERROR).json({
                success: false,
                message: "Internal server error",
            });
        }
    }

    async getBlogDetails(req: Request, res: Response): Promise<Response<BlogDetailsResponseInterface>> {
        try {
            const { blogId } = req.params;
            const blogDetails = await blogRepositories.getBlogDetailsWithComments(blogId);

            if (_.isObject(blogDetails) && !_.isEmpty(blogDetails)) {
                return res.status(StatusCode.OK).json({
                    success: true,
                    message: "Blog details fetched successfully",
                    data: blogDetails,
                });
            } else {
                return res.status(StatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Blog not found",
                });
            }
        } catch (error) {
            console.log(error);
            return res.status(StatusCode.SERVER_ERROR).json({
                success: false,
                message: "Internal server error",
            });
        }
    }

    async getBlogsByAuthor(req: Request, res: Response): Promise<Response<GetBlogByAuthorResponseInterface>> {
        try {
            const { authorId } = req.params;
            // Implementation to get blogs by authorId
            if (!Types.ObjectId.isValid(authorId)) {
                return res.status(StatusCode.BAD_REQUEST).json({ message: "Invalid author ID" });
            }
            const blogs = await blogRepositories.getAllBlogsByAuthor(authorId);

            if(!_.isEmpty(blogs) && _.isObject(blogs)) {
                return res.status(StatusCode.OK).json({
                    success: true,
                    message: "Blogs fetched successfully",
                    data: blogs,
                });
            } else {
                return res.status(StatusCode.NOT_FOUND).json({
                    success: false,
                    message: "No blogs found for this author",
                });
            }
        } catch (error) {
            console.log(error);
            return res.status(StatusCode.SERVER_ERROR).json({
                success: false,
                message: "Internal server error",
            });
        }
    }
}



export const blogController = new BlogController();