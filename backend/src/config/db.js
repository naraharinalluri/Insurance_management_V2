const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const seedDatabase = require('../seed-data');

module.exports = async function connectDB() {
  let uri = process.env.MONGO_URI;
  
  try {
    if (!uri || uri.includes('localhost')) {
      console.log('ℹ️  Attempting to use in-memory MongoDB for development...');
      const mongod = await MongoMemoryServer.create();
      uri = mongod.getUri();
      console.log('✅ In-memory MongoDB started at:', uri);
    }
    
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('🚀 MongoDB connected');
    await seedDatabase();
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    if (!process.env.MONGO_URI) {
      console.log('Retrying with in-memory MongoDB...');
      const mongod = await MongoMemoryServer.create();
      uri = mongod.getUri();
      await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
      console.log('✅ In-memory MongoDB started as fallback');
    } else {
      throw err;
    }
  }
};
