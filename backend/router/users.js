const express = require("express");
const router = express.router();


// get users 
router.get("/" , (req,res) =>{
   
    res.send("All users");
})





module.exports = router;
