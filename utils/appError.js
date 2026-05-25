class appError extends Error {
    constructor() {
        super();

    }

    Create(message, status, code) {
        this.message = message
        this.status = status
        this.code = code
        return this;


    }
}


module.exports = new appError()