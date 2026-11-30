import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username : {
        type : String,
        minlength : [4 , "username should be 4 characters long"],
        unique : true,
        required : true
    },
    name : {
        type : String,
        unique : false,
        required : true,
    },
    email : {
        type : String,
        unique : true,
        required : true
    },
    password : {
        type : String,
        unique : true,
        required : true
    },
    age : {
        type : Number,
        min : [18, "You are not old enough to use this web"],
        unique : false,
        required : true
    },
    about : {
        type : String,
        unique : false,
        required:false
    }
})


const userModal = mongoose.model("users" , userSchema)
export default userModal;