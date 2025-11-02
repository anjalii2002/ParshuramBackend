// For production, use a service like Twilio to send SMS
// This is a mock implementation for development

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Mock function to send OTP (replace with actual SMS service in production)
const sendOTP = async (phone, otp) => {
  console.log(`Sending OTP ${otp} to phone number ${phone}`);
  // In production, integrate with Twilio, Nexmo, or another SMS service
  return true;
};

module.exports = {
  generateOTP,
  sendOTP
};