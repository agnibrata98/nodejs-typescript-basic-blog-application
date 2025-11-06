"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentModel = exports.CommentSchemaValidate = void 0;
const mongoose_1 = require("mongoose");
const joi_1 = __importDefault(require("joi"));
//validation schema
exports.CommentSchemaValidate = joi_1.default.object({
    comment: joi_1.default.string().required().min(5),
    blogId: joi_1.default.string().required(),
    createdBy: joi_1.default.string().required()
});
const CommentSchema = new mongoose_1.Schema({
    comment: {
        type: String,
        required: true
    },
    blogId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Blog",
        required: true
    },
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });
const CommentModel = (0, mongoose_1.model)("Comment", CommentSchema);
exports.CommentModel = CommentModel;
