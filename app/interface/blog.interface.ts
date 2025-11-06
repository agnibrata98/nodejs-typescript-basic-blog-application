import { Types } from "mongoose";

export interface BlogInterface {
  title: string;
  description: string;
  blogImage: string;
  authorId: string | Types.ObjectId;
}
