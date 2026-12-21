const express=require("express")
const {handleUserSignup,handleUserLogin}=require("../controllers/user");
const router=express.Router();

router.get("/auth/me",(req,res)=>{
    return req.user ? res.json({user:req.user}) : res.status(401).json({error:"Not logged in"});
});
router.post("/auth/signup",handleUserSignup);
router.post("/auth/login",handleUserLogin);
router.post("/auth/logout",(req,res)=>{
    res.clearCookie("token", { httpOnly:true, sameSite:"lax", secure:process.env.NODE_ENV === "production" });
    return res.json({ok:true});
});

router.post("/signup",handleUserSignup);
router.post("/login",handleUserLogin);
router.post("/logout",(req,res)=>{
    res.clearCookie("token", { httpOnly: true });
    return res.redirect("/");
});

module.exports=router;
