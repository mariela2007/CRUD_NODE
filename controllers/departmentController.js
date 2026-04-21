const Department = require('../models/Department');

exports.getAll = async (req, res) => {
    const data = await Department.findAll();
    res.json(data);
};

exports.create = async (req, res) => {
    const data = await Department.create(req.body);
    res.json(data);
};

// AGREGA ESTO:
exports.update = async (req, res) => {
    await Department.update(req.body, { where: { id: req.params.id } });
    res.json({ message: "Departamento actualizado" });
};

exports.delete = async (req, res) => {
    await Department.destroy({ where: { id: req.params.id } });
    res.json({ message: "Departamento eliminado" });
};