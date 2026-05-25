const express = require('express')
const appError = require('../utils/appError')
const { signUpValidator } = require('../middlewares/userValidator');
const { loginValidator } = require('../middlewares/loginValidator')
const upload = require('../middlewares/multerConfig');





















const router = express.Router()
const userControl = require('../controllers/usersControl')







router.route('/signUp').post(upload.single('avatar'), signUpValidator, userControl.signUp)
router.route('/login')
    .post(loginValidator, userControl.login)



module.exports = router