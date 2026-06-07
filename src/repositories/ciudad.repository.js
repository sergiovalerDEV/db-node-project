const { Ciudad, Lugar } = require('../models');

const getAll = (limit, offset) =>
    Ciudad.findAndCountAll({ limit, offset });

const getById = (id) =>
    Ciudad.findByPk(id, { include: [{ model: Lugar, as: 'lugares' }] });

const create = (data) =>
    Ciudad.create(data);

const update = (id, data) =>
    Ciudad.update(data, { where: { id } });

const remove = (id) =>
    Ciudad.destroy({ where: { id } });

module.exports = { getAll, getById, create, update, remove };
