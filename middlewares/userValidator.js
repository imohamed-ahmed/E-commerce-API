const { body, validationResult } = require('express-validator');
const appError = require('../utils/appError');
const httpStatus = require('../utils/httpstatus');


const signUpValidator = [
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required')
        .isLength({ min: 3 }).withMessage('Name must be at least 3 characters'),

    body('email')
        .trim()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Please enter a valid email address'),

    body('password')
        .notEmpty().withMessage('Password is required')
        .isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),

    body('phone')
        .trim()
        .notEmpty().withMessage('Phone number is required')
        .isMobilePhone('ar-EG').withMessage('Please enter a valid Egyptian phone number'),

    body('address')
        .trim()
        .notEmpty().withMessage('Address is required for shipping'),


    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {

            const errorMessages = errors.array().map(err => err.msg);
            return next(appError.Create(errorMessages, httpStatus.FAIL, 400));
        }
        next();
    }
];

module.exports = { signUpValidator };