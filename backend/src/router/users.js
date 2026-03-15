const express = require("express");
const router = express.Router();


// get users 
router.get("/" , (req,res) =>{
   
    res.send("All users");
})


router.get("/file",(req,res)=>{
    res.sendFile("/html/index.html");
})



module.exports = router;
