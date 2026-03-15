const express = require("express");
const cors = require("cors");
const path = require("path");
const app =  express();

// middlewares

app.use(express.static(path.join(__dirname,'/src/public')));
app.use(express.json());   // Middleware to parse JSON


// All routes 

const usersRouter = require("./router/users");


// useing routers

app.use("/users", usersRouter);


module.exports = app;














