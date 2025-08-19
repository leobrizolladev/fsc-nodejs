const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const uri = `mongodb+srv://${process.env.MONGODB_USER}:${process.env.MONGODB_PASSWORD}@fscnodejs.rvdgkiy.mongodb.net/?retryWrites=true&w=majority&appName=fscNodeJs`;

const connectToDatabase = async () => {
  await mongoose.connect(uri);
};

module.exports = connectToDatabase;
