const mongoose=require("mongoose");
const { type } = require("os");
const { boolean } = require("webidl-conversions");


const userSchema=mongoose.Schema({
    profile:Buffer,
    fullname:{
        type:String,
        trim:true,
        
    },
    email:String,
    password:String,
    cart:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"product",
        default:[]
    }],
    orders:{
        type:Array,
        ref: "product",
    },
    dob:Number,
    address:String,
    contact:Number,
    picture:String

})
module.exports=mongoose.model("user",userSchema)