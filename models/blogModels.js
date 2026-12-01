
const mongoose = require("mongoose");

let blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    content: {
        type: String
    },

    author: {
        type: String,
        required: true
    },

    image: {
        type: String
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    }
});

let Blogs = mongoose.model("blogs", blogSchema);

module.exports = Blogs;
