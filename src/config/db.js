const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.log("========== FULL MONGODB ERROR ==========");
    console.dir(error, { depth: null });
    console.log("========================================");
    process.exit(1);
  }
};

module.exports = connectDB;