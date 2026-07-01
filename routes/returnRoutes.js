const express = require("express");

const router = express.Router();

const {

    returnBook,

    getReturnedBooks

} = require("../controllers/returnController");

// Return Book

router.put("/:id", returnBook);

// Get Returned Books

router.get("/", getReturnedBooks);

module.exports = router;