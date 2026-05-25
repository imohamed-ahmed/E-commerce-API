const asyncWrapper = require("../middlewares/asyncWrapper")
const User = require("../models/usersModel")
const appError = require('../utils/appError')
const httpStatus = require('../utils/httpStatus')
const bcrypt = require('bcrypt');
const generateToken = require("../utils/tokengenerate");










const getUsers = asyncWrapper(async (req, res, next) => { })

const signUp = asyncWrapper(async (req, res, next) => {


    const { email, name, password, role, phone, address } = req.body

    const user = await User.findOne({ email })

    if (user) {
        return next(appError.Create("this Email already exist", httpStatus.FAIL, 401))

    }

    const hashedPassword = await bcrypt.hash(password, 10)


    let filename = 'uploads/profile.png'
    if (req.file) {
        filename = req.file.filename
    }


    const newuser = new User({ email, name, phone, address, role, password: hashedPassword, avatar: filename })
    const token = await generateToken({ email: newuser.email, id: newuser._id, role: newuser.role })

    newuser.token = token

    await newuser.save()

    res.status(201).json({
        status: httpStatus.SUCCESS,
        data: {
            token,
            user: {
                id: newuser._id,
                name: newuser.name,
                email: newuser.email,
                role: newuser.role,
                avatar: newuser.avatar
            }
        }
    })



})

const login = asyncWrapper(async (req, res, next) => {
    const { email, password } = req.body;


    const user = await User.findOne({ email: email }).select('+password');


    if (!user) {
        return next(appError.Create("Incorrect email or password", httpStatus.FAIL, 401));
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
        return next(appError.Create("Incorrect email or password", httpStatus.FAIL, 401));
    }


    const token = await generateToken({ email: user.email, id: user._id, role: user.role });

    res.status(200).json({
        status: httpStatus.SUCCESS,
        data: {
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                avatar: user.avatar
            }
        }
    });
});

const deleteUser = asyncWrapper(async (req, res, next) => { })





module.exports = { getUsers, signUp, login, deleteUser }