const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const employeeRoutes = require('./routes/employeeRoutes');
const departmentRoutes = require('./routes/departmentRoutes'); // Nueva ruta
require('./models/Employee');
require('./models/Department');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Usar ambas rutas
app.use('/empleados', employeeRoutes);
app.use('/departamentos', departmentRoutes);

sequelize.sync({ alter: true }).then(() => {
    console.log('✅ Sistema completo: Departamentos y Empleados sincronizados.');
    app.listen(3000, () => console.log('Servidor en http://localhost:3000'));
});