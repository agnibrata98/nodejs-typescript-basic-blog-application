import { model, Schema } from "mongoose";
import Joi from "joi";
import { BlogInterface } from "../interface/blog.interface";

//validation schema
export const BlogSchemaValidate = Joi.object({
  title: Joi.string().required().min(3),
  description: Joi.string().required().min(10),
  blogImage: Joi.string().required(),
  authorId: Joi.string().required()
});

const BlogSchema = new Schema<BlogInterface>(
  {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    blogImage: {
      type: String,
      required: true
    },
    authorId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

const BlogModel = model<BlogInterface>("Blog", BlogSchema);

export { BlogModel };
