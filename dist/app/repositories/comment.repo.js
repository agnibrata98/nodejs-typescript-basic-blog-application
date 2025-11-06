"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentRepositories = void 0;
const comment_model_1 = require("../models/comment.model");
class CommentRepositories {
    async create(data) {
        const comment = await comment_model_1.CommentModel.create(data);
        return comment;
    }
}
const commentRepositories = new CommentRepositories();
exports.commentRepositories = commentRepositories;
