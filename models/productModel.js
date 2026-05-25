const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Product title is required'],
        trim: true,
        minlength: [3, 'Too short product title']
    },
    description: {
        type: String,
        required: [true, 'Product description is required'],
        minlength: [20, 'Too short product description']
    },
    quantity: {
        type: Number,
        required: [true, 'Product quantity (stock) is required'],
        min: [0, 'Quantity cannot be negative']
    },
    sold: {
        type: Number,
        default: 0
    },
    price: {
        type: Number,
        required: [true, 'Product price is required'],
        trim: true,
        max: [200000, 'Too expensive product'],
        min: [0, 'Price cannot be negative']
    },
    priceAfterDiscount: {
        type: Number,
        default: 0
    },
    image: {
        type: String,
        required: [true, 'Product image is required']
    },
    category: {
        type: String,
        required: [true, 'Product must belong to a category'],
        trim: true
    }
}, {
    timestamps: true
});


const Product = mongoose.model('product', productSchema);

module.exports = Product