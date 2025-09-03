const mongoose = require("mongoose");

const Contact_Schema = mongoose.Schema({
    name: {
        type: String,

    },
    email: {
        type: String,

    },
    Contact: {
        type: Number,

    },
    Message: {
        type: String,

    }
}, { timestamps: true })

const Contact_Model = mongoose.model("Contact", Contact_Schema);

module.exports = Contact_Model