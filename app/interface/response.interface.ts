export interface CreateBlogResponseInterface {
  success: boolean;
  message: string;
  data: {
    _id: string;
    title: string;
    description: string;
    blogImage: string;
    authorId: string;
    createdAt: Date;
    updatedAt: Date;
  };
}

export interface GetAllBlogsResponseInterface {
  success: boolean;
  message: string;
  data: Array<{
    _id: string;
    title: string;
    description: string;
    blogImage: string;
    createdAt: Date;
    updatedAt: Date;
    authorDetails: {
      name: string;
      email: string;
    };
  }>;
}

export interface BlogDetailsResponseInterface {
  success: boolean;
  message: string;
  data: {
    _id: string;
    title: string;
    description: string;
    blogImage: string;
    createdAt: Date;
    updatedAt: Date;
    authorDetails: {
      _id: string;
      name: string;
      email: string;
    };
    comments: Array<{
      _id: string;
      comment: string;
      createdAt: Date;
      commenterDetails: {
        name: string;
        email: string;
      };
    }>;
  };
}

export interface GetBlogByAuthorResponseInterface {
  success: boolean;
  message: string;
  data: {
    author: {
      id: string;
      name: string;
      email: string;
    };
    blogs: Array<{
      _id: string;
      title: string;
      description: string;
      blogImage: string;
      createdAt: Date;
    }>;
  };
}


export interface CreateCommentInterface {
    success: boolean;
    message: string;
    data: {
        _id: string;
        comment: string;
        blogId: string;
        createdBy: string;
        createdAt: Date;
        updatedAt: Date;
    };
}