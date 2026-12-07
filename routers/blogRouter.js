
const express = require("express");

const {
    getAllBlogs,
    getBlogById,
    createBlogs,
    updateBlog,
    deleteBlog,
    getMyBlogs
} = require("../controllers/blogController");

const checkLogin = require("../Middlewares/checkLogin");

const router = express.Router();

router.get("/", getAllBlogs);

router.get("/my-blogs", checkLogin, getMyBlogs);

router.get("/:id", getBlogById);

router.post("/add", checkLogin, createBlogs);

router.put("/update/:id", checkLogin, updateBlog);

router.delete("/delete/:id", checkLogin, deleteBlog);

module.exports = router;
