const express = require('express');
const router = express.Router();
const productController = require('../controllers/productControl');
const { createProductValidator } = require('../middlewares/productValidator');
const verifyToken = require('../middlewares/verfiyToken');
const allowedTo = require('../middlewares/allowedTo');
const upload = require('../middlewares/multerConfig');

router.route('/').get(productController.getProducts)
    .post(
        verifyToken,
        allowedTo('admin'),
        upload.single('image'),
        createProductValidator,
        productController.createProduct
    );

router.route('/:productId')
    .get(productController.getProduct)
    .patch(
        verifyToken,
        allowedTo('admin'),
        upload.single('image'),
        productController.updateProduct
    )
    .delete(
        verifyToken,
        allowedTo('admin'),
        productController.deleteProduct
    );

module.exports = router;