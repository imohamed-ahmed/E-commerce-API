
const mongoose = require('mongoose')
const validator = require('validator');



const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        trim: true,
        unique: true,
        lowercase: true,
        validate: {
            validator: function (value) {
                return validator.isEmail(value);
            },
            message: "Please enter a valid email",
        }
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        trim: true,
        select: false
    },
    address: {
        type: String,
        required: [true, 'Address is required for shipping'],
        trim: true
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required'],
    }, role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }, avatar: {
        type: String,
        default: 'uploads/profile.png'
    }, token: {
        type: String
    }
}, {
    timestamps: true
})


const User = mongoose.model('user', userSchema)

module.exports = User