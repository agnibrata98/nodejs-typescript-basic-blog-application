"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importDefault(require("express"));
const db_1 = require("./app/config/db");
const app = (0, express_1.default)();
const port = process.env.PORT || 8000;
app.use(express_1.default.json());
const auth_routes_1 = require("./app/routers/api/auth.routes");
app.use('/api/auth', auth_routes_1.authRouter);
const user_routes_1 = require("./app/routers/api/user.routes");
app.use('/api/user', user_routes_1.userRouter);
const blog_routes_1 = require("./app/routers/api/blog.routes");
app.use('/api/blog', blog_routes_1.blogRouter);
const comment_routes_1 = require("./app/routers/api/comment.routes");
app.use('/api/comment', comment_routes_1.commentRouter);
db_1.db.then(() => {
    app.listen(process.env.PORT, () => console.log(`Server is listening on port http://localhost:${process.env.PORT}`));
});
