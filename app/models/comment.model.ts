import { model, Schema } from "mongoose";
import Joi from "joi";
import { CommentInterface } from "../interface/comment.interface";

//validation schema
export const CommentSchemaValidate = Joi.object({
  comment: Joi.string().required().min(5),
  blogId: Joi.string().required(),
  createdBy: Joi.string().required()
});

const CommentSchema = new Schema<CommentInterface>(
  {
    comment: {
      type: String,
      required: true
    },
    blogId: {
      type: Schema.Types.ObjectId,
      ref: "Blog",
      required: true
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

const CommentModel = model<CommentInterface>("Comment", CommentSchema);

export { CommentModel };
