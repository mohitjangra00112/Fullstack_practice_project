const express = require("express");
const cors = require("cors");
const path = require("path");
const app =  express();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
dotenv.config();

app.use(cors({
  origin: "http://localhost:5173",                                                                  
  methods: ["GET", "POST", "PUT", "DELETE"],
}));
// middlewares
app.use(express.json());   // Middleware to parse JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname,'/src/public')));

// All routes 

const usersRouter = require("./router/users");


// useing routers

app.use("/users", usersRouter);


module.exports = app;














