require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const Admin = require("./src/models/Admin");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Admin.deleteMany({});

    const password = await bcrypt.hash("admin123", 10);

    await Admin.create({
      email: "admin@test.com",
      password,
    });

    console.log(" Admin Created");

    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

createAdmin();