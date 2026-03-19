import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
            index: true
        },

        phone: {
            type: String,
            match: /^[0-9]{10,15}$/,
            default: ""
        },

        gender: {
            type: String,
            default: ""
        },

        dob: {
            type: Date,
            default: null
        }
    },

    { timestamps: true }
);

export const Profile = mongoose.models.Profile || mongoose.model("Profile", profileSchema);
