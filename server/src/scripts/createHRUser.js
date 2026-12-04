import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import connectDB from "../config/db.js";
import User from "../models/user.model.js";

const createHRUser = async () => {
  const {
    HR_NAME: name,
    HR_EMAIL: email,
    HR_PASSWORD: password,
  } = process.env;

  if (!name?.trim() || !email?.trim() || !password) {
    throw new Error("Missing HR account credentials");
  }

  if (password.length < 12 || Buffer.byteLength(password) > 72) {
    throw new Error("Password must have at least 12 characters and at most 72 bytes");
  }

  await connectDB();

  try {
    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      console.log("HR user already exists.");
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
    });

    console.log("HR user created successfully.");
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected.");
  }
};

await createHRUser();