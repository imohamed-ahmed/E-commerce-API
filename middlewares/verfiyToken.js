const jwt = require('jsonwebtoken');
const appError = require('../utils/appError');
const httpStatus = require('../utils/httpstatus');

const verifyToken = (req, res, next) => {

    const authHeader = req.headers['authorization'] || req.headers['Authorization'];


    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(appError.Create('Token is required. Please login first.', httpStatus.FAIL, 401));
    }


    const token = authHeader.split(' ')[1];

    try {

        const currentUser = jwt.verify(token, process.env.JWT_TOKEN);


        req.currentUser = currentUser;

        next();
    } catch (error) {

        if (error.name === 'TokenExpiredError') {
            return next(appError.Create('Your token has expired. Please login again.', httpStatus.FAIL, 401));
        }
        return next(appError.Create('Invalid token. Access denied.', httpStatus.FAIL, 401));
    }
};

module.exports = verifyToken;