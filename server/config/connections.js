require('dotenv').config();
const mongoose = require('mongoose');

const MONGODB_URI =
  process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/curated-crates';

// Reuse one connection across serverless invocations (Vercel) and local restarts.
let connectionPromise = null;

function connectDB() {
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(MONGODB_URI).then(() => mongoose.connection);
    connectionPromise.catch(() => {
      connectionPromise = null;
    });
  }
  return connectionPromise;
}

module.exports = { connectDB, MONGODB_URI };
