const Employee = require('../models/Employee');
const Department = require('../models/Department'); // <--- IMPORTA ESTO
exports.getAll = async (req, res) => {
    try {
        const data = await Employee.findAll({ include: [Department] });
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};
exports.create = async (req, res) => {
    try {
        const data = await Employee.create(req.body);
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};
exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const [updated] = await Employee.update(req.body, { where: { id: id } });
        if (updated) {
            res.json({ message: "Empleado actualizado correctamente" });
        } else {
            res.status(404).json({ error: "Empleado no encontrado" });
        }
    } catch (err) { res.status(500).json({ error: err.message }); }
};
exports.delete = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Employee.destroy({ where: { id: id } });
        if (deleted) {
            res.json({ message: "Empleado eliminado" });
        } else {
            res.status(404).json({ error: "Empleado no encontrado" });
        }
    } catch (err) { res.status(500).json({ error: err.message }); }
};