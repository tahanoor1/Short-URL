const shortid =require("shortid");
const UrlModel=require("../models/url");

async function handleGenerateNewShortURL(req,res){
    const {url}= req.body|| {};
    
    if (typeof url !== "string" || !url.trim()) return res.status(400).json({error:"url is required"});
    let parsedUrl;
    try { parsedUrl = new URL(url); } catch { return res.status(400).json({error:"url must be valid"}); }
    if (!["http:", "https:"].includes(parsedUrl.protocol)) return res.status(400).json({error:"url must use http or https"});
    const shortID=shortid();
    await UrlModel.create({
        shortId: shortID,
        redirectURL: parsedUrl.toString(),
        visitHistory:[],
         createdBy: req.user._id

    });
    if (req.path.startsWith("/api/")) {
        const created = await UrlModel.findOne({shortId:shortID});
        return res.status(201).json({url:created});
    }
    return res.render("home",{urls: await UrlModel.find({createdBy:req.user._id})});
    
}

async function handleGetAnalytics(req,res){
    const shortId=req.params.shortId;
    const result=await UrlModel.findOne({shortId, createdBy:req.user._id});
    if (!result) return res.status(404).json({error:"URL not found"});
    return res.json({
        totalClicks:result.visitHistory.length,
        analytics:result.visitHistory,
    });
}



module.exports={
    handleGenerateNewShortURL,
       handleGetAnalytics,
    
};
