const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Ciudad = sequelize.define('Ciudad', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    country: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    coordinates: {
        type: DataTypes.JSON,
        allowNull: false,
    },
    timestamp: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
    },
    habitants: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
    },
    image: {
        type: DataTypes.TEXT('long'),
        allowNull: false,
    },
}, {
    tableName: 'ciudades',
    timestamps: false,
});

module.exports = Ciudad;
