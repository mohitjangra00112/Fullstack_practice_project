const jwt = require("jsonwebtoken");
function authmiddleware(req,res ,next){
    
    let token = req.headers["authorization"];
      if (!token) return res.status(401).json({ message: "No token" });
          const parts = token.split(" ");
          token = parts[1];
      try{ 
        const SECRET = "mysecretkey";   //// temp for now else save in .env 
         console.log(token);
        const decode = jwt.verify(token , SECRET);
        req.user = decode;   // save all user info in req.user like email , name ,etc 

        next();

      }catch(err){
        console.log(err);
        res.status(500).json({ message: "Token error" });
      }
}


module.exports = authmiddleware;