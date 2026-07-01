const Book = require("./Book");
const Borrow = require("./Borrow");

// One book can have many borrow records
Book.hasMany(Borrow, {
    foreignKey: "BookId",
    onDelete: "CASCADE"
});

// Each borrow record belongs to one book
Borrow.belongsTo(Book, {
    foreignKey: "BookId"
});

module.exports = {
    Book,
    Borrow
};