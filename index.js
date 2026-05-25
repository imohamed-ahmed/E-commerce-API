const express = require('express')
const mongoose = require('mongoose')
const userRouter = require('./routes/users')
const productRouter = require('./routes/products')
const httpStatus = require('./utils/httpStatus')


const cors = require('cors')



require('dotenv').config()


const app = express()








app.use(cors())
app.use(express.json())
app.use('/api/users', userRouter)
app.use('/api/products', productRouter)

mongoose.connect(process.env.MONGODB_URL).then(() => {
    console.log('mongodp server started')

}
)
app.all("*path", (req, res, next) => {
    next(new AppError("Endpoint was not found", 404));
});
app.use((err, req, res, next) => {

    if (err.code === 11000) {

        const field = Object.keys(err.keyValue)[0];
        const value = err.keyValue[field];

        return res.status(400).json({
            status: 'fail',
            message: `${field} "${value}" already exists`
        });
    }

    res.status(err.statusCode || 500).json({
        status: 'error',
        message: err.message
    });
});
app.listen(process.env.PORT, () => {

    console.log(`listening at port: ${process.env.PORT}`)
})