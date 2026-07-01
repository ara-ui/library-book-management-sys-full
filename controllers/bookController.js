const { Book } = require("../models");


// Add New Book


const addBook = async (req, res) => {

    try {

        const { bookName, author } = req.body;

        if (!bookName || !author) {

            return res.status(400).json({

                message: "Book Name and Author are required"

            });

        }

        const book = await Book.create({

            bookName,
            author

        });

        res.status(201).json({

            success: true,

            message: "Book Added Successfully",

            book

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// Get All Books


const getBooks = async (req, res) => {

    try {

        const books = await Book.findAll({

            order: [["id", "DESC"]]

        });

        res.status(200).json({

            success: true,

            books

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

module.exports = {

    addBook,

    getBooks

};