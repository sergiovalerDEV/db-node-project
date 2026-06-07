const lugarService = require('../services/lugar.service');
const { sendSuccess, sendError, sendPaginated } = require('../adapters/http/sendResponse');
const { validationResult } = require('express-validator');

const getByCiudad = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const { count, rows } = await lugarService.getByCiudad(req.params.ciudad_id, page, limit);
        sendPaginated(res, rows, count, page, limit);
    } catch (err) {
        sendError(res, err.message);
    }
};

const getById = async (req, res) => {
    try {
        const lugar = await lugarService.getById(req.params.id);
        sendSuccess(res, lugar);
    } catch (err) {
        sendError(res, err.message, 404);
    }
};

const create = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return sendError(res, errors.array(), 400);
    try {
        const lugar = await lugarService.create(req.body);
        sendSuccess(res, lugar, 201);
    } catch (err) {
        sendError(res, err.message);
    }
};

const update = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return sendError(res, errors.array(), 400);
    try {
        const lugar = await lugarService.update(req.params.id, req.body);
        sendSuccess(res, lugar);
    } catch (err) {
        sendError(res, err.message, 404);
    }
};

const remove = async (req, res) => {
    try {
        await lugarService.remove(req.params.id);
        sendSuccess(res, { message: 'Lugar eliminado correctamente' });
    } catch (err) {
        sendError(res, err.message, 404);
    }
};

module.exports = { getByCiudad, getById, create, update, remove };
