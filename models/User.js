import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: true,
            trim: true
        },

        lastName: {
            type: String,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            index: true
        },

        image: {
            type: String,
            default: ""
        },

        role: {
            type: String,
            enum: ["Patient", "Doctor", "Admin"],
            default: "Patient"
        },

        isActive: {
            type: Boolean,
            default: true
        },

        lastLoginAt: {
            type: Date
        }
    },

    { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model("User", userSchema);