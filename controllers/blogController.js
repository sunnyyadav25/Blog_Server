
const Blogs = require("../models/blogModels");

// Get all blogs (Public)
async function getAllBlogs(req, res) {
    try {
        const data = await Blogs.find().sort({ _id: -1 });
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

// Search blogs by title, description and author (Public)
async function searchBlogs(req, res) {
    try {
        const search = req.query.q || "";

        if (!search.trim()) {
            const blogs = await Blogs.find().sort({ _id: -1 });
            return res.status(200).send(blogs);
        }

        const blogs = await Blogs.find({
            $or: [
                { title: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } },
                { author: { $regex: search, $options: "i" } }
            ]
        }).sort({ _id: -1 });

        res.status(200).send(blogs);
    } catch (error) {
        res.status(500).send(error.message);
    }
}

// Get logged-in user's blogs
async function getMyBlogs(req, res) {
    try {
        const data = await Blogs.find({
            userId: req.user.userId
        }).sort({ _id: -1 });

        res.status(200).send(data);
    } catch (error) {
        res.status(500).send(error.message);
    }
}

// Create new blog
async function createBlogs(req, res) {
    try {
        const data = req.body;

        const newBlog = await Blogs.create({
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
        const id = req.params.id;

        const updatedBlog = await Blogs.findOneAndUpdate(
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
        const id = req.params.id;

        const deletedBlog = await Blogs.findOneAndDelete({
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
    searchBlogs,
    getMyBlogs,
    createBlogs,
    updateBlog,
    deleteBlog
};
