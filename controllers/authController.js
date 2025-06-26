const userModel = require("../models/user-model");
const bcrypt = require("bcrypt");
const jwt=require("jsonwebtoken")
const{ generateToken }=require("../utils/generateToken");
const ownerModel = require("../models/owner-model");

module.exports.registerUser=async function (req, res) {
    try {
      let { email, fullname, password } = req.body;
      
    
      
      let user = await userModel.findOne({ email });
      
      if(email=="hasifulsk664@gmail.com"){
        
        req.flash("error","This email is used please provide another email.")
        return res.redirect('/')
      }
      else if(user) {
        req.flash("error","you have already an account");
        return res.redirect("/");
        
      }
      bcrypt.genSalt(10, function (err, salt) {
        bcrypt.hash(password, salt, async function (err, hash) {
          if (err) {
            return res.send(err.message);
          } else {
            let user = await userModel.create({
              email,
              fullname,
              password: hash,
            });
            
            let token=generateToken(user);
            res.cookie("token",token);
            req.flash("success","Your account created sucessfully.");
            return res.redirect("/shop")
          }
        });
      });
    } catch (err) {
      res.send(err.message);
    }
  }

module.exports.loginUser=async function(req,res) {
  let {email,password}=req.body;
  let user=await userModel.findOne({email}) || await ownerModel.findOne({email});
  
  if(!user){
    req.flash("error","Incorrect password or email");
    return res.redirect("/");
  }
  bcrypt.compare(password,user.password,function(err,result){
    
    if(result){
      let token=generateToken(user);
      res.cookie('token',token);
      res.redirect("/shop");
    }
    else{
      req.flash("error","Incorrect password or email");
      return res.redirect("/")
    }
  })
  
}  


module.exports.logout=function(req,res){
  res.cookie("token","");
  res.redirect("/");
}