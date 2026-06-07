const ciudadRepository = require('../repositories/ciudad.repository');

const getAll = async (page, limit) => {
    const offset = (page - 1) * limit;
    return ciudadRepository.getAll(limit, offset);
};

const getById = async (id) => {
    const ciudad = await ciudadRepository.getById(id);
    if (!ciudad) throw new Error('Ciudad no encontrada');
    return ciudad;
};

const create = async (data) =>
    ciudadRepository.create(data);

const update = async (id, data) => {
    const ciudad = await ciudadRepository.getById(id);
    if (!ciudad) throw new Error('Ciudad no encontrada');
    await ciudadRepository.update(id, data);
    return ciudadRepository.getById(id);
};

const remove = async (id) => {
    const ciudad = await ciudadRepository.getById(id);
    if (!ciudad) throw new Error('Ciudad no encontrada');
    return ciudadRepository.remove(id);
};

module.exports = { getAll, getById, create, update, remove };
