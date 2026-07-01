const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    "library_db",
    "root",
    "admin123",
    {
        host: "localhost",
        dialect: "mysql",
        logging: false
    }
);

sequelize.authenticate()
.then(() => {

    console.log("Database Connected");

})
.catch((err) => {

    console.log(err);

});

module.exports = sequelize;