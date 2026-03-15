const express = require("express");
const router = express.Router();
const path = require("path");
const User = require("../models/user");
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken");
const SECRET = "mysecretkey";
const loginSchema = require("../schemas/loginSchema");
const validationMiddleware = require("../middleware/validationMiddleware");
const registerSchema = require("../schemas/registerSchema");

const authmiddleware = require("../middleware/auth");
const multerMiddleware = require("../middleware/multer");

// get users 
router.post("/" , authmiddleware, multerMiddleware.single("file") ,(req,res) =>{
      const user = req.user;
      const file = req.file;

      console.log(file);
    res.json({
        user,
        file
    });
})

// add users in db

router.post("/add" , async(req,res)=>{
    const {name , email} = req.body;
    await User.create({
         name:name,
        email:email,
        password:"1234"
    });

    console.log("New User created");

    res.send("New User Added");
})


router.get("/clear" , async(req,res)=>{
      await User.truncate();
      console.log("table clear");
      res.send("Table cleared");
})

router.get("/file",(req,res)=>{
    res.sendFile(path.join(__dirname , "../public/html/index.html"));
})


router.post("/login" , validationMiddleware(loginSchema) , async(req,res)=>{
    const  user_email  = req.body.email;
    const  user_password = req.body.password;

    let user = await User.findOne({
        where:{
            email:user_email
        }
    })

    const {id , name , email , password} = user.dataValues;
      const isMatch = await bcrypt.compare(user_password,password);
    
    const token = jwt.sign(    ////  jwt token generation 
        {email:user_email,
         name : name 
        },
        SECRET,
        {expiresIn:"1h"}
    );

    if(isMatch){
        res.status(200).json(token);
    }

    else{
        res.status(500).send("error ");
    }

})

router.post("/register" , validationMiddleware(registerSchema) , async(req,res)=>{
    const  user_email  = req.body.email;
    const  user_password = req.body.password;
    const user_name = req.body.name;
    const hashedPassword = await bcrypt.hash(user_password, 10);
 
    await User.create({
        name:user_name,
        email:user_email,
        password:hashedPassword
    })

    res.status(200).send("Registered");

})



module.exports = router;
