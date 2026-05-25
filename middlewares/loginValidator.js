const { body, validationResult } = require('express-validator');
const appError = require('../utils/appError');
const httpStatus = require('../utils/httpstatus');

const loginValidator = [
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Please enter a valid email address'),

    body('password')
        .notEmpty().withMessage('Password is required'),

    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const errorMessages = errors.array().map(err => err.msg);
            return next(appError.Create(errorMessages, httpStatus.FAIL, 400));
        }
        next();
    }
];

module.exports = { loginValidator };