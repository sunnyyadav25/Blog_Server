
const express = require("express");

const {
    getAllBlogs,
    getBlogById,
    searchBlogs,
    createBlogs,
    updateBlog,
    deleteBlog,
    getMyBlogs
} = require("../controllers/blogController");

const checkLogin = require("../Middlewares/checkLogin");

const router = express.Router();

router.get("/", getAllBlogs);

// Search route (Public)
router.get("/search", searchBlogs);

// My blogs (Protected)
router.get("/my-blogs", checkLogin, getMyBlogs);

// Single blog (Public)
router.get("/:id", getBlogById);

// Create blog (Protected)
router.post("/add", checkLogin, createBlogs);

// Update blog (Protected)
router.put("/update/:id", checkLogin, updateBlog);

// Delete blog (Protected)
router.delete("/delete/:id", checkLogin, deleteBlog);

module.exports = router;
