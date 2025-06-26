const cookieParser = require("cookie-parser");
const express=require("express");
const app =express();
const path=require("path");
const db=require("./config/mongoose-connection")
const ownersRouter=require("./routes/ownersRouter");
const productsRouter=require("./routes/productsRouter");
const usersRouter=require("./routes/usersRouter");
const index=require("./routes/index")
const flash=require("connect-flash");
const expressSession=require("express-session")
require("dotenv").config();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(cookieParser());

app.use(expressSession({
    resave:false,
    saveUninitialized:false,
    // secret:process.env.EXPRESS_SESSION_SECRET
    secret:"hasiful"
}))
app.use(flash());
app.set("view engine","ejs");

app.use("/",index)
app.use("/owners",ownersRouter);
app.use("/users",usersRouter);
app.use("/products",productsRouter);

// app.get("/",(req,res)=>{
//     res.send("hey ");
// })

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});