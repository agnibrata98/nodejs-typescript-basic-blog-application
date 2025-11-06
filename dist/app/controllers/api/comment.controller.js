"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentController = void 0;
const comment_model_1 = require("../../models/comment.model");
const comment_repo_1 = require("../../repositories/comment.repo");
const lodash_1 = __importDefault(require("lodash"));
const StatusCode_1 = require("../../helper/StatusCode");
class CommentController {
    async createComment(req, res) {
        try {
            const { blogId } = req.params;
            const { comment } = req.body;
            const createdBy = req.user?.id;
            // Validation logic can be added here
            const { error } = comment_model_1.CommentSchemaValidate.validate({
                comment,
                blogId,
                createdBy,
            });
            if (error) {
                return res.status(StatusCode_1.StatusCode.BAD_REQUEST).json({
                    success: false,
                    message: error.details[0].message,
                });
            }
            else {
                // Logic to save comment to database can be added here
                const newComment = await comment_repo_1.commentRepositories.create({
                    comment,
                    blogId,
                    createdBy,
                });
                if (lodash_1.default.isObject(newComment) && !lodash_1.default.isEmpty(newComment)) {
                    return res.status(StatusCode_1.StatusCode.CREATED).json({
                        success: true,
                        message: "Comment created successfully",
                        data: newComment,
                    });
                }
                else {
                    return res.status(StatusCode_1.StatusCode.BAD_REQUEST).json({
                        success: false,
                        message: "Comment creation failed",
                    });
                }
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
exports.commentController = new CommentController();
