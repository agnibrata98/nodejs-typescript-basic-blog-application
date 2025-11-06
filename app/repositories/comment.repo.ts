import { CommentInterface } from "../interface/comment.interface";
import { CommentModel } from "../models/comment.model";

class CommentRepositories {
    async create (data: CommentInterface): Promise<CommentInterface> {
        const comment = await CommentModel.create(data);
        return comment;
    }
}

const commentRepositories = new CommentRepositories();

export { commentRepositories };