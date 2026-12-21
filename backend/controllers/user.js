const User=require("../models/user");
const {setUser}= require("../service/auth")
const {hashPassword, verifyPassword}=require("../service/password");

async function handleUserSignup (req, res){
const {name,email,password,jobTitle,gender}=req.body

try {
await User.create({
    name,
    email,
    password: await hashPassword(password),
    jobTitle,
    gender,
});
} catch (error) {
    if (error.code === 11000) return req.path.startsWith("/auth/")
        ? res.status(409).json({error:"Email already registered"})
        : res.status(409).send("Email already registered");
    throw error;
}

return req.path.startsWith("/auth/") ? res.status(201).json({ok:true}) : res.redirect("/");
    
}

async function handleUserLogin (req, res){
const {email,password}=req.body

const user=await User.findOne({email});
if (!user || !(await verifyPassword(password, user.password))) {
    if (req.path.startsWith("/auth/")) return res.status(401).json({error:"Invalid email or password"});
    return res.status(401).render("login",{err:"Invalid email or password"});
}

// const sessionId=uuidv4();
const token=setUser( user);
res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
});
return req.path.startsWith("/auth/") ? res.json({ok:true,user:{_id:user._id,email:user.email,name:user.name,role:user.role}}) : res.redirect("/");
}


module.exports={
    handleUserSignup,
    handleUserLogin,
}
