
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('empresa_db', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
});

module.exports = sequelize;
