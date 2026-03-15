// npm install express sequelize pg pg-hstore
const {Sequelize } = require("sequelize");
const sequelize = new Sequelize({
    host:process.env.HOST,
    username:process.env.DB_USERNAME,
    password:process.env.PASSWORD,
    database:process.env.DATABASE,
    port:process.env.DB_PORT,
    dialect:process.env.DIALECT
})


async function testConnection(){
  const res = await sequelize.authenticate();

  console.log("DB connected");
}

testConnection();

module.exports = sequelize;