const mongoose=require("mongoose");


const ownerSchema=mongoose.Schema({
    profile:Buffer,
    fullname:{
        type:String,
        trim:true,
        minLength:3,
    },
    dob:Number,
    email:String,
    password:String,
    
    products:{
        type:Array,
        default:[]
    },
    address:String,
    
    
    gstin:String

})
module.exports=mongoose.model("owner",ownerSchema)