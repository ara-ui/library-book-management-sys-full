const { Book, Borrow } = require("../models");

// ==========================
// Return Book
// ==========================

const returnBook = async (req, res) => {

    try {

        // Find Borrow Record

        const borrow = await Borrow.findOne({

            where: {

                BookId: req.params.id,

                status: "Borrowed"

            }

        });

        if (!borrow) {

            return res.status(404).json({

                success: false,

                message: "Borrow Record Not Found"

            });

        }

        const returnDate = new Date();

        let fine = 0;

        // Calculate Fine

        if (returnDate > borrow.dueDate) {

            const difference = returnDate - borrow.dueDate;

            const hours = Math.ceil(

                difference / (1000 * 60 * 60)

            );

            fine = hours * 10;

        }

        // Update Borrow Table

        borrow.returnDate = returnDate;
        borrow.fine = fine;
        borrow.status = "Returned";

        await borrow.save();

        // Update Book Status

        const book = await Book.findByPk(req.params.id);

        book.status = "Available";

        await book.save();

        res.status(200).json({

            success: true,

            message: "Book Returned Successfully",

            fine,

            returnDate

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
// Get Returned Books
// ==========================

const getReturnedBooks = async (req, res) => {

    try {

        const returnedBooks = await Borrow.findAll({

            attributes: [
                "id",
                "borrowDate",
                "dueDate",
                "returnDate",
                "fine"
            ],

            where: {

                status: "Returned"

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

            returnedBooks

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

    returnBook,

    getReturnedBooks

};