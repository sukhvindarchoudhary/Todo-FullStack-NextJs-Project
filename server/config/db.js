const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/todoapp';
    
    console.log('🔌 Attempting to connect to MongoDB...');
    console.log('Connection String:', mongoUri.substring(0, 50) + '...');
    
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      retryWrites: true,
      w: 'majority',
      family: 4 // Force IPv4
    });

    console.log('\n' + '='.repeat(60));
    console.log('✅ ✅ ✅  DATABASE CONNECTED SUCCESSFULLY!  ✅ ✅ ✅');
    console.log('='.repeat(60));
    console.log(`📊 Database: ${mongoose.connection.name}`);
    console.log(`🏠 Host: ${mongoose.connection.host}`);
    console.log(`🔗 Connection Status: ${mongoose.connection.readyState === 1 ? 'CONNECTED' : 'CONNECTING'}`);
    console.log('='.repeat(60) + '\n');
    
    return mongoose.connection;
  } catch (error) {
    console.error('❌ MongoDB connection failed!');
    console.error('Error Message:', error.message);
    console.error('Error Code:', error.code);
    
    // More detailed error info
    if (error.name === 'MongooseError') {
      console.error('⚠️  Mongoose Error - Check your connection string');
    }
    if (error.message.includes('authentication failed')) {
      console.error('⚠️  Authentication Error - Check credentials in connection string');
    }
    if (error.message.includes('ECONNREFUSED')) {
      console.error('⚠️  Connection Refused - MongoDB server might not be running');
    }
    if (error.message.includes('EHOSTUNREACH') || error.message.includes('getaddrinfo')) {
      console.error('⚠️  Network Error - Check internet connection or firewall settings');
    }
    
    // Don't exit, let server run and display error on frontend
    console.error('\n💡 Troubleshooting:');
    console.error('1. Check MongoDB Atlas IP whitelist allows 0.0.0.0/0');
    console.error('2. Verify credentials in connection string');
    console.error('3. Check internet connection');
    console.error('4. Try again in a few moments\n');
  }
};

// Setup connection event listeners
mongoose.connection.on('connected', () => {
  console.log('\n' + '🟢'.repeat(30));
  console.log('✅ DATABASE IS CONNECTED - Server is working!');
  console.log('🟢'.repeat(30) + '\n');
});

mongoose.connection.on('disconnected', () => {
  console.log('\n' + '🔴'.repeat(30));
  console.log('❌ DATABASE DISCONNECTED');
  console.log('🔴'.repeat(30) + '\n');
});

mongoose.connection.on('reconnected', () => {
  console.log('\n' + '🟡'.repeat(30));
  console.log('🔄 DATABASE RECONNECTED - Connection restored!');
  console.log('🟡'.repeat(30) + '\n');
});

mongoose.connection.on('error', (err) => {
  console.error('\n' + '❌'.repeat(20));
  console.error('⚠️  DATABASE ERROR:', err.message);
  console.error('❌'.repeat(20) + '\n');
});

module.exports = connectDB;
