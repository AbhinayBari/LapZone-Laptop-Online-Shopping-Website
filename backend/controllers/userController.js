import User  from '../models/Usermodel.js';
import jwt from 'jsonwebtoken';
import bcrypt  from 'bcryptjs';


// Register a new user
export const registerUser = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        // Check if the user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create a new user
        const newUser = new User({
            username,
            email,
            password: hashedPassword, // Set confirmedPassword to false initially
        });

        await newUser.save();

        // Generate a JWT token
        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: '7days' });


        res.status(201).json({ token, user: newUser , message: 'User registered successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};  

// login user

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Check if the user exists
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Compare the provided password with the hashed password in the database
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Generate a JWT token
        const token = jwt.sign({ id: user._id, role: user.role}, process.env.JWT_SECRET, { expiresIn: '7d' });
        
        const { password: userPassword, ...safeUser } = user.toObject();

         res.status(200).json({
           token,
           user: safeUser,
           message: 'User Login successful'
     });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

//logout user
export const logoutUser = async (req, res) => {
    try {
        // Invalidate the token by sending an empty token or setting it to null
        res.status(200).json({ token: null, message: 'User logged out successfully' });
    } catch (error) {

        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
}

export default registerUser;