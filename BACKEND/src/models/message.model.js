import mongoose from "mongoose";

const messageSchema=mongoose.Schema({
    conversation:{type:mongoose.Schema.Types.ObjectId,ref:"Conversation",required:true},
    sender:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
    receiver:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
    content:{type:String,required:true},
    imageOrVideoUrl:{type:String},
    contentType:{type:String,enum:["text","image","video"],required:true},
    reactions:[
      {user:{type:mongoose.Schema.ObjectId,ref:"User"},
      emoji:String}
    ],
    messageStatus:{type:String,enum:["sent","delivered","read"],default:"sent"},

},{timestamps:true});

const MessageModel=mongoose.model("Message",messageSchema);
export default MessageModel;