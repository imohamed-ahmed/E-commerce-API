const multer = require('multer');
const appError = require('../utils/appError');
const httpStatus = require('../utils/httpstatus');


const diskStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads")
    },
    filename: function (req, file, cb) {

        const ext = file.mimetype.split('/')[1]

        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const fileName = `file-${uniqueSuffix}.${ext}`;

        cb(null, fileName)
    }
})

const filefilter = (req, file, cb) => {
    const type = file.mimetype.split('/')[0]
    if (type === 'image') {

        return cb(null, true)
    }
    return cb(appError.Create("allow images only", null, 400), false)

}


const upload = multer({
    storage: diskStorage, fileFilter: filefilter, limits: {
        fieldSize: 3 * 1024 * 1024
    }
})


module.exports = upload