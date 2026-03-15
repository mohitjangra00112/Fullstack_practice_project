const app = require("./app");

const sequelize = require("./config/db_connection");


app.listen(process.env.PORT , ()=>{
    console.log("server is listening");
})
