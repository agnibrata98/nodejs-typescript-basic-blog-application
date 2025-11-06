import { Request, Response } from "express";
import { CommentSchemaValidate } from "../../models/comment.model";
import { commentRepositories } from "../../repositories/comment.repo";
import _ from "lodash";
import { StatusCode } from "../../helper/StatusCode";
import { CreateCommentInterface } from "../../interface/response.interface";

class CommentController {
    async createComment(req: Request, res: Response): Promise<Response<CreateCommentInterface>> {
        try {
            const { blogId } = req.params;
            const { comment } = req.body;
            const createdBy = (req as any).user?.id;

            // Validation logic can be added here
            const { error } = CommentSchemaValidate.validate({
                comment,
                blogId,
                createdBy,
            });

            if (error) {
                return res.status(StatusCode.BAD_REQUEST).json({
                    success: false,
                    message: error.details[0].message,
                });
            } else {
                // Logic to save comment to database can be added here
                const newComment = await commentRepositories.create({
                    comment,
                    blogId,
                    createdBy,
                });

                if(_.isObject(newComment) && !_.isEmpty(newComment)) {
                    return res.status(StatusCode.CREATED).json({
                        success: true,
                        message: "Comment created successfully",
                        data: newComment,
                    });
                } else {
                    return res.status(StatusCode.BAD_REQUEST).json({
                        success: false,
                        message: "Comment creation failed",
                    });
                }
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

export const commentController = new CommentController();