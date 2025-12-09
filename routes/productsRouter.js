const express=require("express");
const router=express.Router();
const upload=require("../config/multer-config");
const productModel=require("../models/product-model");
const isLoggedin = require("../middlewares/isLoggedin");

router.post("/create",upload.single("image"),async function(req,res){

    try{let {name,authorName,serialNo,price,discount,bgcolor,panelcolor,textcolor}=req.body;
    let product=await productModel.create({
        image:req.file.buffer,
        serialNo,
        authorName,
        name,
        price,
        discount,
        bgcolor,
        panelcolor,
        textcolor

    })
    req.flash("success","Product created successfully.")
    res.redirect("/owners/admin")}
    catch(err){
        res.send(err.messeage);
     
    }
});

router.get("/delete/:id",isLoggedin,async function(req,res) {
    const product=await productModel.findOneAndDelete({_id:req.params.id});
    req.flash("success","Product deleted successfully.")
    return res.redirect("/owners/admin")
})

router.get("/edit/:id",isLoggedin,async function(req,res) {
    const product=await productModel.findOne({_id:req.params.id});
    // console.log(product.image)
    return res.render("edit.ejs",{product,admin:true});
})
router.post("/edit/:id",isLoggedin,async function(req,res) {
    const { name, price, discount, bgcolor, panelcolor, textcolor } = req.body;
    // console.log(req.body)
    let updateFields = { name, price, discount, bgcolor, panelcolor, textcolor };
    // console.log(updateFields)
    const product=await productModel.findOneAndUpdate({_id:req.params.id},updateFields,{new:true});
    req.flash("success","Product updated successfully.")
    res.redirect("/owners/admin");
})






module.exports=router; 