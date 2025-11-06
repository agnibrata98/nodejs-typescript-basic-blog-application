"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.blogRepositories = void 0;
const mongoose_1 = require("mongoose");
const blog_model_1 = require("../models/blog.model");
class BlogRepositories {
    async create(data) {
        const blog = await blog_model_1.BlogModel.create(data);
        return blog;
    }
    async getAll() {
        return await blog_model_1.BlogModel.aggregate([
            {
                $lookup: {
                    from: "users", // must match your User collection name in MongoDB
                    localField: "authorId",
                    foreignField: "_id",
                    as: "authorDetails"
                }
            },
            {
                $unwind: "$authorDetails"
            },
            {
                $project: {
                    _id: 1,
                    title: 1,
                    description: 1,
                    blogImage: 1,
                    createdAt: 1,
                    updatedAt: 1,
                    "authorDetails.name": 1,
                    "authorDetails.email": 1
                }
            },
            { $sort: { createdAt: -1 } }
        ]);
    }
    async getBlogDetailsWithComments(blogId) {
        const objectId = new mongoose_1.Types.ObjectId(blogId);
        const result = await blog_model_1.BlogModel.aggregate([
            // Match the specific blog
            { $match: { _id: objectId } },
            // Lookup author details
            {
                $lookup: {
                    from: "users", // collection name in MongoDB
                    localField: "authorId",
                    foreignField: "_id",
                    as: "authorDetails"
                }
            },
            { $unwind: "$authorDetails" },
            // Lookup all comments for this blog
            {
                $lookup: {
                    from: "comments",
                    localField: "_id",
                    foreignField: "blogId",
                    as: "comments",
                    pipeline: [
                        {
                            $lookup: {
                                from: "users",
                                localField: "createdBy",
                                foreignField: "_id",
                                as: "commenterDetails"
                            }
                        },
                        { $unwind: "$commenterDetails" },
                        {
                            $project: {
                                _id: 1,
                                comment: 1,
                                createdAt: 1,
                                "commenterDetails.name": 1,
                                "commenterDetails.email": 1
                            }
                        },
                        { $sort: { createdAt: -1 } } // newest comments first
                    ]
                }
            },
            // Project final fields
            {
                $project: {
                    _id: 1,
                    title: 1,
                    description: 1,
                    blogImage: 1,
                    createdAt: 1,
                    updatedAt: 1,
                    "authorDetails._id": 1,
                    "authorDetails.name": 1,
                    "authorDetails.email": 1,
                    comments: 1
                }
            }
        ]);
        return result[0] || null;
    }
    async getAllBlogsByAuthor(authorId) {
        const result = await blog_model_1.BlogModel.aggregate([
            {
                $match: {
                    authorId: new mongoose_1.Types.ObjectId(authorId)
                }
            },
            {
                $lookup: {
                    from: "users", // collection name for the User model
                    localField: "authorId",
                    foreignField: "_id",
                    as: "author"
                }
            },
            {
                $unwind: "$author"
            },
            {
                $group: {
                    _id: "$author._id",
                    author: {
                        $first: {
                            id: "$author._id",
                            name: "$author.name",
                            email: "$author.email"
                        }
                    },
                    blogs: {
                        $push: {
                            _id: "$_id",
                            title: "$title",
                            description: "$description",
                            blogImage: "$blogImage",
                            createdAt: "$createdAt"
                        }
                    }
                }
            },
            {
                $project: {
                    _id: 0,
                    author: 1,
                    blogs: 1
                }
            }
        ]);
        return result.length ? result[0] : null;
    }
}
const blogRepositories = new BlogRepositories();
exports.blogRepositories = blogRepositories;
