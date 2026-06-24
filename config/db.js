const mongoose = require('mongoose');

/**
 * Opens the connection to MongoDB.
 *
 * The server is allowed to boot even if the database is unreachable so that
 * a missing/incorrect MONGO_URI doesn't take down the whole process during
 * development — every database-backed route will simply respond with a
 * clear error until the connection succeeds.
 */
const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/cardfile';

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB connected -> ${mongoose.connection.host}/${mongoose.connection.name}`);
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    console.error('   Check that MongoDB is running and that MONGO_URI in your .env file is correct.');
  }
};

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected.');
});

module.exports = connectDB;
