const jwt = require('jsonwebtoken');



const generateToken = (payload) => {

    return jwt.sign(payload, process.env.JWT_TOKEN, { expiresIn: '10m' })
}


module.exports = generateToken