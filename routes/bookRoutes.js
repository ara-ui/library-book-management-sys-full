const express = require("express");

const router = express.Router();

const {

    addBook,

    getBooks

} = require("../controllers/bookController");

// Add Book

router.post("/", addBook);

// Get All Books

router.get("/", getBooks);

module.exports = router;