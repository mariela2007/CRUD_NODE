const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Department = sequelize.define('Department', {
    nombre: { type: DataTypes.STRING, allowNull: false }
});

module.exports = Department;