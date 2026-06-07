const sendSuccess = (res, data, statusCode = 200) => {
    res.status(statusCode).json({ success: true, data });
};

const sendError = (res, message, statusCode = 500) => {
    res.status(statusCode).json({ success: false, error: message });
};

const sendPaginated = (res, data, total, page, limit) => {
    res.status(200).json({
        success: true,
        data,
        pagination: {
            total,
            page,
            limit,
            pages: Math.ceil(total / limit),
        },
    });
};

module.exports = { sendSuccess, sendError, sendPaginated };
