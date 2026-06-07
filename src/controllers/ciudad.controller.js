const ciudadService = require('../services/ciudad.service');
const { sendSuccess, sendError, sendPaginated } = require('../adapters/http/sendResponse');
const { validationResult } = require('express-validator');

const getAll = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const { count, rows } = await ciudadService.getAll(page, limit);
        sendPaginated(res, rows, count, page, limit);
    } catch (err) {
        sendError(res, err.message);
    }
};

const getById = async (req, res) => {
    try {
        const ciudad = await ciudadService.getById(req.params.id);
        sendSuccess(res, ciudad);
    } catch (err) {
        sendError(res, err.message, 404);
    }
};

const create = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return sendError(res, errors.array(), 400);
    try {
        const ciudad = await ciudadService.create(req.body);
        sendSuccess(res, ciudad, 201);
    } catch (err) {
        sendError(res, err.message);
    }
};

const update = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return sendError(res, errors.array(), 400);
    try {
        const ciudad = await ciudadService.update(req.params.id, req.body);
        sendSuccess(res, ciudad);
    } catch (err) {
        sendError(res, err.message, 404);
    }
};

const remove = async (req, res) => {
    try {
        await ciudadService.remove(req.params.id);
        sendSuccess(res, { message: 'Ciudad eliminada correctamente' });
    } catch (err) {
        sendError(res, err.message, 404);
    }
};

module.exports = { getAll, getById, create, update, remove };
