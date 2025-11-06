"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = __importDefault(require("express"));
const auth_controller_1 = require("../../controllers/api/auth.controller");
const authRouter = express_1.default.Router();
exports.authRouter = authRouter;
// create method [post] for user registration
authRouter.post('/register', auth_controller_1.authController.register);
// create method [post] for user login
authRouter.post('/login', auth_controller_1.authController.login);
