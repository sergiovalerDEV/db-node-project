const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Lugar = sequelize.define('Lugar', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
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
    ciudad_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
    },
}, {
    tableName: 'lugares',
    timestamps: false,
});

module.exports = Lugar;
