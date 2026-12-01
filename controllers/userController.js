
const Users = require("../models/userModels");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Get all users
const getAllusers = async (req, res) => {
    try {
        let data = await Users.find().select("-password");
        res.status(200).send(data);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

// Verify JWT token
const verifyToken = async (req, res) => {
    try {
        let header = req.headers.authorization;

        if (!header) {
            return res.status(401).send("No header provided");
        }

        let token = header.split(" ")[1];

        if (!token) {
            return res.status(401).send("Token not provided");
        }

        let { userId } = jwt.verify(token, "PrivateKey");

        let user = await Users.findById(userId).select("-password");

        if (!user) {
            return res.status(404).send("User not found");
        }

        res.status(200).json({
            message: "Token verified",
            user
        });

    } catch (error) {
        res.status(401).send("Invalid or expired token");
    }
};

// Register user
const registerUser = async (req, res) => {
    try {
        let data = req.body;

        let existingUser = await Users.findOne({ email: data.email });

        if (existingUser) {
            return res.status(409).send("User already exists");
        }

        let hashPassword = bcrypt.hashSync(data.password, 10);

        let newUser = await Users.create({
            ...data,
            password: hashPassword
        });

        let userWithoutPassword = newUser.toObject();
        delete userWithoutPassword.password;

        res.status(201).send(userWithoutPassword);

    } catch (error) {
        res.status(500).send(error.message);
    }
};

// Login user
const loginUser = async (req, res) => {
    try {
        let data = req.body;

        let existingUser = await Users.findOne({
            email: data.email
        });

        if (!existingUser) {
            return res.status(404).send("No user found. Register first");
        }

        let result = bcrypt.compareSync(
            data.password,
            existingUser.password
        );

        if (!result) {
            return res.status(401).send("Invalid Password");
        }

        let token = jwt.sign(
            { userId: existingUser._id },
            "PrivateKey"
        );

        let user = existingUser.toObject();
        delete user.password;

        res.status(200).json({
            message: "Login successful",
            token,
            user
        });

    } catch (error) {
        res.status(500).send(error.message);
    }
};

// Update user
const updatedUser = async (req, res) => {
    try {
        let id = req.query.id;
        let data = req.body;

        let updatedUser = await Users.findByIdAndUpdate(
            id,
            data,
            { new: true, runValidators: true }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).send("User not found");
        }

        res.status(200).send(updatedUser);

    } catch (error) {
        res.status(500).send(error.message);
    }
};

// Delete user
const deletedUser = async (req, res) => {
    try {
        let id = req.query.id;

        let deletedUser = await Users.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).send("User not found to delete");
        }

        res.status(200).send("User deleted successfully");

    } catch (error) {
        res.status(500).send(error.message);
    }
};

module.exports = {
    getAllusers,
    registerUser,
    updatedUser,
    deletedUser,
    loginUser,
    verifyToken
};
