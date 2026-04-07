import mongoose from "mongoose";

const blacklistedTokenSchema=new mongoose.Schema({
    token:{type:String,required:[true,"Token is required"]}
},{timestamps:true});

const blacklistedTokenModel= mongoose.model("BlacklistedToken",blacklistedTokenSchema)

export default blacklistedTokenModel;