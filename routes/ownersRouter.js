const express=require("express");
const router=express.Router();
const ownerModel=require("../models/owner-model")
const isLoggedin = require("../middlewares/isLoggedin");
const bcrypt = require("bcrypt");
const jwt=require("jsonwebtoken")
const{ generateToken }=require("../utils/generateToken");
const productModel = require("../models/product-model");

router.get("/login",function(req,res){
    let error=req.flash("error")
    res.render("owner-login.ejs",{loggedin:false,error});
});





if(process.env.NODE_ENV==="development"){
    router.post("/create",async function(req,res){
        let {fullname,email,password}=req.body;
        let owners=await ownerModel.find();
        if(owners.length > 0){
            return res.status(503).send("you don't have permission to create a new owner.")
        }
        bcrypt.genSalt(10, function (err, salt) {
                bcrypt.hash(password, salt, async function (err, hash) {
        
        let createdOwner=await ownerModel.create({
            fullname,
            email,
            password:hash,
        })
                })
})
        
        res.render("admin.ejs")
    });
    
}
router.post("/login",async function(req,res) {
  let {email,password}=req.body;
  let user=await ownerModel.findOne({email});
  
  if(!user){
    req.flash("error","Incorrect  email");
    return res.redirect("/owners/login");
  }
  bcrypt.compare(password,user.password,function(err,result){
    
    if(result){
      let token=generateToken(user);
      res.cookie('token',token);
      res.render("admin.ejs");
    }
    else{
        console.error("Error comparing passwords:", err);
        req.flash("error", "An error occurred while processing your login.");
        return res.redirect("/owners/login");
      }
  })
  
}    );



router.get("/prodCreate",function(req,res){
    let success=req.flash("success");
    res.render("createProduct.ejs",{success,admin:true});
});

router.get("/admin",async function(req,res){
    const products=await productModel.find();
    let success=req.flash("success")
    res.render("admin.ejs",{admin:true,products,success});
});





module.exports=router;

