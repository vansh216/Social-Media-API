const jwt=require('jsonwebtoken');
const JWT_SECRET="putanysupersecretkeyhere";

module.exports=function(req,res,next){
     const header = req.headers["authorization"];

       if (!header.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "Unauthorized: No Bearer token" });
  }


     const token = header.split(" ")[1];
     
    if(!token){
        res.status(401).json({
            msg: "Unauthorized"
        })
    }

    try {
         const decoded = jwt.verify(token,JWT_SECRET);

    if(decoded){
        req.userId = decoded.userId;
        next();
    }else{
          res.json({
            msg: "Unauthorized"
        })
    }
    } catch (error) {
         res.status(401).json({msg:'Token is not valid'});
    }

   


}