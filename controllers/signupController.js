import Signup from '../models/Signup.js';

export const createSignup = async (req, res) => {
  try {
    const newSignup = new Signup(req.body);
    await newSignup.save();
    res.status(201).json({ message: 'Signup created successfully', data: newSignup });
  } catch (error) {
    res.status(500).json({ message: 'Error creating signup', error: error.message });
  }
};