const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:[true , "your email address required"],
        unique:true,
        
    },
    username: {
        type:String,
        required:[true , "your username is required"],

    },
    password:{
        type:String,
        required:[true , "your password required"],

    },

    createdAt:{
        type:Date,
        default:new Date(),

    },
})

userSchema.pre("save" , async function () {
    if (!this.isModified("password")) return ;
    this.password = await bcrypt.hash(this.password , 12);
    
     
});

module.exports = mongoose.model("User" , userSchema);