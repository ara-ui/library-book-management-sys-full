const express = require("express");

const router = express.Router();

const {

    borrowBook,

    getBorrowedBooks

} = require("../controllers/borrowController");

// Borrow Book

router.post("/:id", borrowBook);

// Get Borrowed Books

router.get("/", getBorrowedBooks);

module.exports = router;