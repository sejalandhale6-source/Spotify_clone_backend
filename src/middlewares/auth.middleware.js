const jwt = require("jsonwebtoken");


async function authArtist(req,res,next){
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message : "unauthorized"
        })
        
    }

    let decoded;
    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        if(decoded.role !== "artist"){
            return res.status(403).json({message : "you dont have accesss to creat an music"})
        }

        req.user =  decoded;

       next();
    }

    catch (err){
        console.log(err);
        return res.status(401).json({
            message : "unauthorized"
        })
    }


}


async function authUser(req,res,next){
    const token = req.cookies.token;

   if(!token){
        return res.status(401).json({
            message : "unauthorized"
        })
        
    }

    let decoded;
    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        if(decoded.role !== "user"){
            return res.status(403).json({message : "you dont have accesss "})
        }

        req.user =  decoded;

       next();
    }

    catch (err){
        console.log(err);
        return res.status(401).json({
            message : "unauthorized"
        })
    }
    
}
module.exports = {authArtist,authUser};