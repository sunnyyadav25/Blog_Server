
const Blogs = require("../models/blogModels");

// Get all blogs (Public)
async function getAllBlogs(req, res) {
    try {
        let data = await Blogs.find();
        res.status(200).send(data);
    } catch (error) {
        res.status(500).send(error.message);
    }
}

// Get single blog by ID (Public)
async function getBlogById(req, res) {
    try {
        const id = req.params.id;

        const blog = await Blogs.findById(id);

        if (!blog) {
            return res.status(404).send("Blog not found");
        }

        res.status(200).send(blog);

    } catch (error) {
        res.status(500).send(error.message);
    }
}

// Get logged-in user's blogs
async function getMyBlogs(req, res) {
    try {
        let data = await Blogs.find({
            userId: req.user.userId
        });

        res.status(200).send(data);
    } catch (error) {
        res.status(500).send(error.message);
    }
}

// Create new blog
async function createBlogs(req, res) {
    try {
        let data = req.body;

        let newBlog = await Blogs.create({
            ...data,
            userId: req.user.userId
        });

        res.status(201).send(newBlog);
    } catch (error) {
        res.status(500).send(error.message);
    }
}

// Update blog (Only owner)
async function updateBlog(req, res) {
    try {
        let id = req.params.id;

        let updatedBlog = await Blogs.findOneAndUpdate(
            {
                _id: id,
                userId: req.user.userId
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedBlog) {
            return res.status(404).send("Blog not found");
        }

        res.status(200).send(updatedBlog);

    } catch (error) {
        res.status(500).send(error.message);
    }
}

// Delete blog (Only owner)
async function deleteBlog(req, res) {
    try {
        let id = req.params.id;

        let deletedBlog = await Blogs.findOneAndDelete({
            _id: id,
            userId: req.user.userId
        });

        if (!deletedBlog) {
            return res.status(404).send("Blog not found");
        }

        res.status(200).send("Blog deleted successfully");

    } catch (error) {
        res.status(500).send(error.message);
    }
}

module.exports = {
    getAllBlogs,
    getBlogById,
    getMyBlogs,
    createBlogs,
    updateBlog,
    deleteBlog
};
