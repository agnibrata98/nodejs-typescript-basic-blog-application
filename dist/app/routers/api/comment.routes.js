"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentRouter = void 0;
const express_1 = __importDefault(require("express"));
const VerifyUserRoleToken_1 = require("../../middleware/VerifyUserRoleToken");
const comment_controller_1 = require("../../controllers/api/comment.controller");
const commentRouter = express_1.default.Router();
exports.commentRouter = commentRouter;
// create method [post] for user registration
commentRouter.post('/create-comment/:blogId', (0, VerifyUserRoleToken_1.verifyUserRoleToken)(["user", "author"]), comment_controller_1.commentController.createComment);
