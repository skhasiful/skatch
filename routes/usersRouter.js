const express=require("express");
const router=express.Router();
const upload=require("../config/multer-config");
const { registerUser,loginUser,logout }=require("../controllers/authController")


router.get("/",function(req,res){
    res.send("hey i am user");
});


router.post("/register",registerUser );

router.post("/login",loginUser );

router.get("/logout",logout );
module.exports=router;