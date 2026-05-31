import 'dotenv/config';
import userModel from '../models/user.model.js';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
    const { username, email, password } = req.body;

    const userAlreadyExists = await userModel.findOne({ email });

    if (userAlreadyExists) {
        return res
            .status(409)
            .json({ success: false, message: 'User already exist.' });
    }

    const user = await userModel.create({ username, email, password });

    const token = jwt.sign(
        {
            id: user._id,
        },
        process.env.JWT_SECRET,
    );

    res.cookie('token', token);

    return res.status(201).json({
        success: true,
        message: 'user create successfully.',
        user: user,
    });
};
