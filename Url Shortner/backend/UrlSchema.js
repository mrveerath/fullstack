import mongoose, { Schema } from "mongoose";

const urlSchema = new Schema({
    url: {
        type: String,
        required: [true, "Original URL is required."],
        match: [/^(https?:\/\/)?([\w\-]+\.)+[\w\-]+(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/, "Invalid URL format."],
    },
    shorted_url: {
        type: String,
        required: true,
    },
    url_expiry: {
        type: Number,
        required: true,
        default: Date.now() + 30 * 24 * 60 * 60 * 1000,
    },
    clicks: {
        type: Number,
        required: true,
        default: 0,
    },
    is_active: {
        type: Boolean,
        required: true,
        default: true,
    },
}, { timestamps: true });

export const Url = mongoose.model("Url", urlSchema);
