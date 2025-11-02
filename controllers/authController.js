import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

export const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check if admin exists
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: 'ई-मेल या पासवर्ड अमान्य है' });
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'ई-मेल या पासवर्ड अमान्य है' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: admin._id, email: admin.email, name: admin.name, role: admin.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.status(200).json({ message: 'साइन-इन सफल', token, name: admin.name, role: admin.role });
  } catch (error) {
    res.status(500).json({ message: 'साइन-इन में त्रुटि', error: error.message });
  }
};