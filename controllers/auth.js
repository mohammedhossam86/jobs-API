const User = require('../models/User');
const { StatusCodes } = require('http-status-codes');
const Errors = require('../errors/index');
const bcrypt = require('bcryptjs');

const register = async (req, res) => {
    
    const user = await User.create({ ...req.body })
    
    res.status(StatusCodes.CREATED).json({
        user: { name:  user.getName() },
        token: user.getToken()
    });
}

const login = async (req, res) => {

    const { email, password } = req.body;

    
    if (!email || !password) {
        throw new Errors.BadRequestError('Please provide email and password');
    }

    const user = await User.findOne({ email })
    // compare password
    if(!user){
        throw new Errors.UnauthenticatedError('Invalid Email');
    }
    
    const isPasswordCorrect = await user.comparePassword(password);
    if(!isPasswordCorrect){
        throw new Errors.UnauthenticatedError('Invalid Password');
    }
    
    res.status(StatusCodes.OK).json({
        user: { name:  user.name },
        token:  user.getToken()
    });
    res.send('Login User').json({ user });
    
}
const getAll = async (req, res) => {
    const user = await User.find({});
    res.status(StatusCodes.OK).json({ user });
}
module.exports = {
  register,
  login,
  getAll
}