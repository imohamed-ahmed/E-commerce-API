const { body, validationResult } = require('express-validator');
const appError = require('../utils/appError');
const httpStatus = require('../utils/httpstatus');

const createProductValidator = [
    body('title')
        .trim()
        .notEmpty().withMessage('Product title is required')
        .isLength({ min: 3 }).withMessage('Title must be at least 3 characters'),

    body('description')
        .trim()
        .notEmpty().withMessage('Product description is required')
        .isLength({ min: 20 }).withMessage('Description must be at least 20 characters'),

    body('quantity')
        .notEmpty().withMessage('Product quantity is required')
        .isNumeric().withMessage('Quantity must be a number')
        .isInt({ min: 0 }).withMessage('Quantity cannot be negative'),

    body('price')
        .notEmpty().withMessage('Product price is required')
        .isNumeric().withMessage('Price must be a number')
        .isFloat({ min: 0 }).withMessage('Price cannot be negative'),

    body('category')
        .trim()
        .notEmpty().withMessage('Category is required'),


    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const errorMessages = errors.array().map(err => err.msg);
            return next(appError.Create(errorMessages, httpStatus.FAIL, 400));
        }
        next();
    }
];

module.exports = { createProductValidator };