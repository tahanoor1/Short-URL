const express=require("express");
const { checkForAuthentication } = require("../middleware/auth");

const {handleGenerateNewShortURL,
       handleGetAnalytics
}=require("../controllers/url");

const router=express.Router();

router.get("/api/urls",checkForAuthentication,async(req,res)=>{
    if (!req.user) return res.status(401).json({error:"Please log in"});
    const urls=await require("../models/url").find({createdBy:req.user._id}).sort({createdAt:-1});
    return res.json({urls});
});
router.post("/api/urls",checkForAuthentication,require("../middleware/auth").restrictTo(["NORMAL"]),handleGenerateNewShortURL);
router.get("/api/urls/:shortId/analytics",checkForAuthentication,require("../middleware/auth").restrictTo(["NORMAL"]),handleGetAnalytics);

router.post("/", checkForAuthentication,handleGenerateNewShortURL);
router.get("/analytics/:shortId", handleGetAnalytics);

module.exports= router; 
