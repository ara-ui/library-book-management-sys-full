const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const Borrow = sequelize.define("Borrow", {

    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },

    borrowDate: {
        type: DataTypes.DATE,
        allowNull: false
    },

    dueDate: {
        type: DataTypes.DATE,
        allowNull: false
    },

    returnDate: {
        type: DataTypes.DATE,
        allowNull: true
    },

    fine: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },

    status: {
        type: DataTypes.ENUM("Borrowed", "Returned"),
        defaultValue: "Borrowed"
    }

});

module.exports = Borrow;