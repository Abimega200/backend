const user = require('../models/user');

const getAllUsers = async (req, res, next) => {
    try {
        const users = await user.find();
        res.json(users);
    } catch (err) {
        next(err);
    }
};

const createUser = async (req, res, next) => {
    try {
        const newUser = await user.create(req.body);
        res.status(201).json(newUser);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { first_name } = req.body;

        if (!first_name) {
            return res.status(400).json({ message: "First name is required" });
        }

        const updatedUser = await user.findByIdAndUpdate(
            id,
            { first_name },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(updatedUser);
    } catch (error) {
        next(error);
    }
};

const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;

        const deletedUser = await user.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ message: "User deleted successfully" });
    } catch (error) {
        next(error);
    }
};

module.exports = { getAllUsers, createUser, updateUser, deleteUser };
