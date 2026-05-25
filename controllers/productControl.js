const asyncWrapper = require("../middlewares/asyncWrapper");
const Product = require('../models/productModel');
const httpStatus = require('../utils/httpstatus');
const appError = require('../utils/appError');

const createProduct = asyncWrapper(async (req, res, next) => {

    if (!req.file) {
        return next(appError.Create("Product image is required", httpStatus.FAIL, 400));
    }


    const { title, description, quantity, price, category, priceAfterDiscount } = req.body;
    const productImage = req.file.filename;
    if (priceAfterDiscount && priceAfterDiscount >= price) {
        return next(appError.Create("Discount price must be less than original price", httpStatus.FAIL, 400));
    }

    const newProduct = await Product.create({
        title,
        description,
        quantity,
        price,
        category,
        priceAfterDiscount: priceAfterDiscount || 0,
        image: productImage
    });


    res.status(201).json({
        status: httpStatus.SUCCESS,
        data: { product: newProduct }
    });
});
const getProducts = asyncWrapper(async (req, res, next) => {
    const queryStringObj = { ...req.query };
    const excludesFields = ['page', 'sort', 'limit', 'fields', 'keyword'];
    excludesFields.forEach(field => delete queryStringObj[field]);

    let queryStr = JSON.stringify(queryStringObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);

    let mongooseQuery = Product.find(JSON.parse(queryStr));

    if (req.query.keyword) {
        const query = {
            $or: [
                { title: { $regex: req.query.keyword, $options: 'i' } },
                { description: { $regex: req.query.keyword, $options: 'i' } }
            ]
        };
        mongooseQuery = mongooseQuery.find(query);
    }

    if (req.query.sort) {
        const sortBy = req.query.sort.split(',').join(' ');
        mongooseQuery = mongooseQuery.sort(sortBy);
    } else {
        mongooseQuery = mongooseQuery.sort('-createdAt');
    }


    if (req.query.fields) {
        const fields = req.query.fields.split(',').join(' ');
        mongooseQuery = mongooseQuery.select(fields);
    } else {
        mongooseQuery = mongooseQuery.select('-__v');
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    mongooseQuery = mongooseQuery.skip(skip).limit(limit);

    const products = await mongooseQuery;

    res.status(200).json({
        status: httpStatus.SUCCESS,
        results: products.length,
        page,
        data: { products }
    });
});


const getProduct = asyncWrapper(async (req, res, next) => {
    const { productId } = req.params;

    const product = await Product.findById(productId);

    if (!product) {
        return next(appError.Create("Product not found", httpStatus.FAIL, 404));
    }

    res.status(200).json({
        status: httpStatus.SUCCESS,
        data: { product }
    });
});

const updateProduct = asyncWrapper(async (req, res, next) => {
    const { productId } = req.params;

    if (req.body.price && req.body.priceAfterDiscount) {
        if (Number(req.body.priceAfterDiscount) >= Number(req.body.price)) {
            return next(appError.Create("Discount price must be less than the original price", httpStatus.FAIL, 400));
        }
    }

    if (req.file) {
        req.body.image = req.file.filename;
    }

    const updatedProduct = await Product.findByIdAndUpdate(productId, req.body, {
        new: true,
        runValidators: true
    });

    if (!updatedProduct) {
        return next(appError.Create("Product not found", httpStatus.FAIL, 404));
    }

    res.status(200).json({
        status: httpStatus.SUCCESS,
        data: { product: updatedProduct }
    });
});

const deleteProduct = asyncWrapper(async (req, res, next) => {
    const { productId } = req.params;

    const deletedProduct = await Product.findByIdAndDelete(productId);

    if (!deletedProduct) {
        return next(appError.Create("Product not found", httpStatus.FAIL, 404));
    }

    res.status(200).json({
        status: httpStatus.SUCCESS,
        message: "Product deleted successfully"
    });
});

module.exports = {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct
};

