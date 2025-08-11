import mongoose, { Schema } from "mongoose";

const todoSchema = new Schema(
    {

        isDeleted: {
            type: Boolean,
            default: false,
        },
        todo: {
            type: String,
            required: true,
        },
        status: {
            type: String,
            required: true,
            enum: ["pending", "complete"], // Only allow these statuses
        },
        username: {
            type: String,
            required: true,
            trim: true,
        },
    },
    { timestamps: true } // Automatically manage createdAt and updatedAt fields
);

export const Todo = mongoose.model("Todo", todoSchema);
