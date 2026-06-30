import mongoose from "mongoose";

const admitSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true
    },
    fatherName: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    counter: {
        type: Number
    },
    role: {
        type: String,
        enum: ["trainer", "member", "user", "admin"],
        default: "user",
        required: true
    }

}, { timestamps: true })

export default mongoose.model("admitSchema", admitSchema)