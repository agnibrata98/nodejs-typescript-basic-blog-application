import { Types } from "mongoose";

export interface CommentInterface {
  comment: string;
  blogId: string | Types.ObjectId;
  createdBy: string | Types.ObjectId;
}
