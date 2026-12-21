const express=require("express");
const {restrictTo,checkForAuthentication}=require("../middleware/auth")
const URL = require("../models/url");

const router=express.Router();


router.get("/admin/urls",restrictTo(["ADMIN"]), async(req,res)=>{
    const allurls=await URL.find({});
    return res.render("home",{
        urls:allurls,
    });
});

// router.get("/",restrictTo(["NORMAL"]), async(req,res)=>{
//     const allurls=await URL.find({createdBy:req.user?._id});
//     return res.render("home",{
//         urls:allurls,
//     });
// });



router.get("/", checkForAuthentication, async (req,res)=>{
    const allurls=await URL.find({createdBy:req.user?._id});
     
    return res.render("home",{
        urls:allurls,
    });
});

router.get("/signup",(req,res)=>{
    return res.render("signup");
});

router.get("/login",(req,res)=>{
    return res.render("login");
});

router.get("/:shortId", async (req, res) => {
    const entry = await URL.findOneAndUpdate(
        { shortId: req.params.shortId },
        { $push: { visitHistory: { timestamp: Date.now() } } },
        { new: true }
    );

    if (!entry) return res.status(404).send("URL not found");

    return res.redirect(entry.redirectURL);
});


module.exports= router; 
