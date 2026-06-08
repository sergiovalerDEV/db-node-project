const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Lugar = sequelize.define('Lugar', {
    id: {
        type: DataTypes.INTEGER,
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
        type: DataTypes.BIGINT,
        allowNull: false,
    },
    ciudad_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    tableName: 'lugares',
    timestamps: false,
});

module.exports = Lugar;