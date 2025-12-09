const mongoose=require("mongoose");
const { type } = require("os");
const { boolean } = require("webidl-conversions");



const productSchema=mongoose.Schema({
    image:Buffer,
    serialNo:String,
    name:String,
    authorName:String,
    price:Number,
    discount:{
        type:Number,
        default:0,
    },
    bgcolor:String,
    panelcolor:String,
    textcolor:String,

})
module.exports=mongoose.model("product",productSchema)