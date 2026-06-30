import mongoose from 'mongoose'

const visitorSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
     role: {
        type: String,
        enum: ["trainer", "member", "user", "admin"],
        default: "user",
        required: true
    }
},{timestamps:true})

export default mongoose.model("Visitor",visitorSchema)