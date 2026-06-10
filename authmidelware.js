const jwt = require("jsonwebtoken");
const protect=(req,res,next)=>{
    try{
        let Token = req.headers["allowed"];
        if(!Token){
            res.status(401).json({message : "Not Allowed To Enter"})
        };
        const decode = jwt.verify(Token,process.env.JWT_SECRET);
        req.user= {id : decode.userId}
        next()
    }catch(error){
        res.status(401).json({error : error.message})
    }
};

module.exports= protect