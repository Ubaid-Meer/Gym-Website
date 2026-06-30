import mongoose, { mongo } from "mongoose";

export const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.Mongo_URI)
        console.log("Database Connected")
    } catch (error) {
        console.error(error , " Failed Connection")
        process.exit(1)
    }
}