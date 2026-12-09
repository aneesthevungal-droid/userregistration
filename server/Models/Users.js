import mongoose from "mongoose";

const userschema = mongoose.Schema({
    username:String,
    location:String,
    mobilnumber:String
})

const userModel = mongoose.model('users',userschema)
export default userModel