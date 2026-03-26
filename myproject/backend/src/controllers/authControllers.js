const {
    registerUserService,
    loginUserService,
  } = require("../services/authService");
  
  const registerUser = async (req, res) => {
    try {
      const { name, email, password } = req.body;
  
      const user = await registerUserService(name, email, password);
  
      res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: user,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  };
  
  const loginUser = async (req, res) => {
    try {
      const { email, password } = req.body;
  
      const user = await loginUserService(email, password);
  
      res.status(200).json({
        success: true,
        message: "Login successful",
        data: user,
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error.message,
      });
    }
  };
  
  module.exports = {
    registerUser,
    loginUser,
  };