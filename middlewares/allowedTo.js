const appErrors = require("../utils/appError")
const httpStatus = require('../utils/httpstatus')


module.exports = (...roles) => {

    return (req, res, next) => {

        if (!roles.includes(req.currentUser.role)) {

            return next(appErrors.Create("you are not allowed to do this", httpStatus.FAIL, 403))

        }

        next()
    }


}