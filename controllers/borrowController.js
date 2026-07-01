const { Book, Borrow } = require("../models");

// ==========================
// Borrow Book
// ==========================

const borrowBook = async (req, res) => {

    try {

        // Find Book

        const book = await Book.findByPk(req.params.id);

        if (!book) {

            return res.status(404).json({

                success: false,

                message: "Book Not Found"

            });

        }

        // Check Status

        if (book.status === "Borrowed") {

            return res.status(400).json({

                success: false,

                message: "Book Already Borrowed"

            });

        }

        // Borrow Date

        const borrowDate = new Date();

        // Due Date (24 Hours)

        const dueDate = new Date(

            borrowDate.getTime() + (24 * 60 * 60 * 1000)

        );

        // Create Borrow Record

        const borrow = await Borrow.create({

            BookId: book.id,

            borrowDate,

            dueDate

        });

        // Update Book Status

        book.status = "Borrowed";

        await book.save();

        res.status(201).json({

            success: true,

            message: "Book Borrowed Successfully",

            borrow

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================
// Get Borrowed Books
// ==========================

const getBorrowedBooks = async (req, res) => {

    try {

        const borrowedBooks = await Borrow.findAll({

            attributes: [
                "id",
                "borrowDate",
                "dueDate",
                "fine",
                "status"
            ],

            where: {
                status: "Borrowed"
            },

            include: [
                {
                    model: Book,
                    attributes: [
                        "id",
                        "bookName",
                        "author"
                    ]
                }
            ],

            order: [["id", "DESC"]]

        });

        res.status(200).json({

            success: true,

            borrowedBooks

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

    borrowBook,

    getBorrowedBooks

};