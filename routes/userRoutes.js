import { Router } from 'express';
import User from '../modules/user.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import RefreshToken from '../modules/refreshToken.js';
import Blacklist from '../modules/blackList.js';
//import redisClient from './redisConfig.js'; 

const authRouter = Router();

// Secretkey for JWT
const secret_key = process.env.JWT_SECRET ;

const generateToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,        
        { expiresIn: "1d" }            
    );
};


authRouter.get('/', (req, res) => {
    res.send("Your server is running");
});

//register user
authRouter.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        //Validation
        if (!username || !email || !password)
            return res.status(400).json({ message: "All fields are required." });

        //Check if user already exists
        const existingUser = await User.findOne({ $or: [{ username }, { email }] });
        if (existingUser)
            return res.status(409).json({ message: "User already exists." });

        //Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        //Save in DB
        const newUser = await User.create({
            username,
            email,
            password: hashedPassword
        });

        //Generate Token
        //const token = generateToken(newUser.id);

        res.status(201).json({
            message: "User registered successfully",
            userId: newUser._id
        });

    } catch (error) {
        res.status(500).json({ message: "Registration failed", error: error.message });
    }
});

//login user
authRouter.post('/login', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if ((!username && !email) || !password) {
            return res.status(400).json({ message: "Username or Email and Password are required." });
        }

        // Find user
        const user = await User.findOne({
            $or: [{ username }, { email }]
        });

        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid password." });
        }

        // Generate token
        const token = generateToken(user._id);

        return res.json({
    message: "Login successful",
    userId: user._id,
    username: user.username,
    email: user.email,
    token: token   
});

    } catch (error) {
        res.status(500).json({ message: "Login failed", error: error.message });
    }
});

//logout
authRouter.post('/logout', async (req, res) => {
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Revoke Refresh Token in MongoDB
    await RefreshToken.updateMany(
    { userId: decoded.userId }, 
    { $set: { is_revoked: true } }
  );
    await Blacklist.create({
    token: token, 
    reason: "User Logged Out",
    expiresAt: new Date(decoded.exp * 1000) // Auto-delete when JWT expires
});

   
    // const jti = decoded.jti; // The unique id for this token
    // const expiration = decoded.exp; // Unix timestamp
    // const now = Math.floor(Date.now() / 1000);
    // const timeLeft = expiration - now;

    // //Blacklist Access Token in REDIS
    // await redisClient.setEx(`bl_${jti}`, timeLeft, 'true');

    // //Revoke Refresh Token in DATABASE
    // await db.RefreshTokens.update(
    //     { is_revoked: true },
    //     { where: { userId: decoded.userId } 
    // });

    res.status(200).send("Logged out successfully");
});

export default authRouter;