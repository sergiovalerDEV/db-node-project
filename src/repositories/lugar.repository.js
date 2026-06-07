const { Lugar } = require('../models');

const getByCiudad = (ciudad_id, limit, offset) =>
    Lugar.findAndCountAll({ where: { ciudad_id }, limit, offset });

const getById = (id) =>
    Lugar.findByPk(id);

const create = (data) =>
    Lugar.create(data);

const update = (id, data) =>
    Lugar.update(data, { where: { id } });

const remove = (id) =>
    Lugar.destroy({ where: { id } });

module.exports = { getByCiudad, getById, create, update, remove };
