"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRouter = void 0;
const express_1 = __importDefault(require("express"));
const user_controller_1 = require("../../controllers/api/user.controller");
const VerifyUserRoleToken_1 = require("../../middleware/VerifyUserRoleToken");
const userRouter = express_1.default.Router();
exports.userRouter = userRouter;
// create method [post] for user registration
userRouter.get('/get-profile', (0, VerifyUserRoleToken_1.verifyUserRoleToken)(["user", "admin"]), user_controller_1.userController.getUserProfile);
