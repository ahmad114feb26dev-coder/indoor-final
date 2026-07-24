const User = require("./models/User"); // Aapka User model
const bcrypt = require("bcryptjs");

const createDefaultAdmin = async () => {
  try {
    const adminExists = await User.findOne({ email: "admin@thecrease.com" });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      await User.create({
        name: "Admin",
        email: "admin@thecrease.com",
        password: hashedPassword,
        role: "admin",
        phone: "1234567890"
      });
      console.log("Default Admin created: admin@thecrease.com / admin123");
    }
  } catch (error) {
    console.error("Error creating default admin:", error);
  }
};

module.exports = createDefaultAdmin;