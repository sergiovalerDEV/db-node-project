const lugarRepository = require('../repositories/lugar.repository');

const getByCiudad = async (ciudad_id, page, limit) => {
    const offset = (page - 1) * limit;
    return lugarRepository.getByCiudad(ciudad_id, limit, offset);
};

const getById = async (id) => {
    const lugar = await lugarRepository.getById(id);
    if (!lugar) throw new Error('Lugar no encontrado');
    return lugar;
};

const create = async (data) =>
    lugarRepository.create(data);

const update = async (id, data) => {
    const lugar = await lugarRepository.getById(id);
    if (!lugar) throw new Error('Lugar no encontrado');
    await lugarRepository.update(id, data);
    return lugarRepository.getById(id);
};

const remove = async (id) => {
    const lugar = await lugarRepository.getById(id);
    if (!lugar) throw new Error('Lugar no encontrado');
    return lugarRepository.remove(id);
};

module.exports = { getByCiudad, getById, create, update, remove };
