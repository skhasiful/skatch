const express = require("express");
const isLoggedin = require("../middlewares/isLoggedin");
const userModel=require("../models/user-model")
const productModel=require("../models/product-model");
const upload=require("../config/multer-config");

const ownerModel = require("../models/owner-model");

const router = express.Router();

router.get("/", function (req, res) {
  let error=req.flash("error");
  res.render("index",{error,loggedin:false});

});

router.get("/account",isLoggedin,async function(req,res){
  const user=await userModel.findOne({email:req.user.email}) || await ownerModel.findOne({email:req.user.email});
  if(req.user.email=="hasifulsk664@gmail.com"){
    var admin=true;
  }
  else{
    var admin =false;
  }
  res.render("myAccount.ejs",{user,admin});
})

router.post("/update-profile",upload.single("profile"),isLoggedin,async function(req,res){
  const user=await userModel.findOneAndUpdate({email:req.user.email}) || await ownerModel.findOneAndUpdate({email:req.user.email});
  if (req.file) {
    // Save the profile image buffer to the `profile` field
    user.profile = req.file.buffer;
    await user.save();
}

  if(req.user.email=="hasifulsk664@gmail.com"){
    var admin=true;
  }
  else{
    var admin =false;
  }
  // console.log(user)
  res.render("myAccount.ejs",{user,admin});
})
router.get("/shop",isLoggedin,async function (req, res) {
  let products=await productModel.find()
  let success=req.flash("success")
  if(req.user.email=="hasifulsk664@gmail.com"){
    var admin=true;
  }
  else{
    var admin =false;
  }
  res.render("shop",{products,success,admin});
});

router.get("/cart",isLoggedin,async function (req, res) {
  
  let user = await userModel.findOne({ email: req.user.email }).populate("cart") ;
  

  
  res.render("cart.ejs",{user,admin:false});
  
});

router.get("/addtocart/:productid",isLoggedin,async function (req, res) {
  
  let user=await userModel.findOne({email:req.user.email});
  // console.log(user)
  user.cart.push(req.params.productid);
  await user.save();
  req.flash("success","Added cart")
  res.redirect("/shop?admin=false");
});






module.exports = router;
