const express = require("express");
const cors = require("cors");
const path = require("path");

const sequelize = require("./db");

// Models
require("./models");

// Routes
const bookRoutes = require("./routes/bookRoutes");
const borrowRoutes = require("./routes/borrowRoutes");
const returnRoutes = require("./routes/returnRoutes");

const app = express();

// Middleware
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

// Routes

app.use("/books", bookRoutes);

app.use("/borrow", borrowRoutes);

app.use("/return", returnRoutes);

// Home

app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "public", "index.html"));

});

// Sync Database

sequelize.sync()
.then(() => {

    console.log("Tables Created");

})
.catch((err) => {

    console.log(err);

});

const PORT = 3000;

app.listen(PORT, () => {

    console.log(`Server Running on Port ${PORT}`);

});