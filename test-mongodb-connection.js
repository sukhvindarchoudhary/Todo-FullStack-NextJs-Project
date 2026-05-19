const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

/**
 * MongoDB Connection Test Script
 * Run this to verify your MongoDB Atlas connection works
 * 
 * Usage: node test-mongodb-connection.js
 */

async function testConnection() {
  console.log('\n' + '='.repeat(60));
  console.log('🧪 MongoDB Atlas Connection Test');
  console.log('='.repeat(60) + '\n');

  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    console.error('❌ Error: MONGODB_URI not found in .env.local');
    console.error('Please create .env.local with MONGODB_URI set\n');
    process.exit(1);
  }

  console.log('📋 Connection Details:');
  console.log(`Connection String: ${mongoUri.substring(0, 60)}...`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}\n`);

  console.log('🔌 Attempting to connect...');

  try {
    const connection = await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });

    console.log('✅ Connection Successful!\n');

    console.log('📊 Database Information:');
    console.log(`✓ Database Name: ${connection.connection.name}`);
    console.log(`✓ Host: ${connection.connection.host}`);
    console.log(`✓ Port: ${connection.connection.port}`);
    console.log(`✓ Ready State: ${connection.connection.readyState} (1 = connected)`);

    // Try to run a simple query
    console.log('\n🔍 Testing Database Operations...');
    
    // Create a test collection
    const testSchema = new mongoose.Schema({
      testField: String,
      timestamp: { type: Date, default: Date.now },
    });

    const TestModel = mongoose.model('TestConnection', testSchema);

    // Insert a test document
    const testDoc = await TestModel.create({
      testField: 'Connection test - ' + new Date().toISOString(),
    });

    console.log('✓ Inserted test document');
    console.log(`  Document ID: ${testDoc._id}`);

    // Read it back
    const foundDoc = await TestModel.findById(testDoc._id);
    console.log('✓ Retrieved test document');
    console.log(`  Content: ${foundDoc.testField}`);

    // Delete it
    await TestModel.deleteOne({ _id: testDoc._id });
    console.log('✓ Deleted test document\n');

    console.log('🎉 All tests passed! MongoDB connection is working perfectly!\n');

    // Display next steps
    console.log('📝 Next Steps:');
    console.log('1. Run: npm run dev');
    console.log('2. Open: http://localhost:3000');
    console.log('3. Start creating todos!\n');

  } catch (error) {
    console.error('❌ Connection Failed!\n');

    console.error('📋 Error Details:');
    console.error(`Error: ${error.message}`);
    console.error(`Code: ${error.code}\n`);

    // Provide specific guidance based on error type
    if (error.message.includes('authentication failed')) {
      console.error('⚠️  Troubleshooting: Authentication Failed');
      console.error('   - Check username in connection string');
      console.error('   - Check password in connection string');
      console.error('   - Verify credentials in MongoDB Atlas\n');
    } else if (error.message.includes('getaddrinfo') || error.message.includes('ENOTFOUND')) {
      console.error('⚠️  Troubleshooting: Network/DNS Error');
      console.error('   - Check your internet connection');
      console.error('   - Check firewall settings');
      console.error('   - Verify connection string format\n');
    } else if (error.message.includes('ECONNREFUSED')) {
      console.error('⚠️  Troubleshooting: Connection Refused');
      console.error('   - MongoDB server might not be running');
      console.error('   - Check if using correct host');
      console.error('   - Verify MongoDB Atlas cluster is active\n');
    } else if (error.message.includes('ServerSelectionError') || error.code === 'ETIMEOUT') {
      console.error('⚠️  Troubleshooting: Timeout/Slow Connection');
      console.error('   - Network connection is slow');
      console.error('   - MongoDB Atlas might be overloaded');
      console.error('   - Check IP whitelist (should be 0.0.0.0/0)');
      console.error('   - Try again in a moment\n');
    }

    console.error('📖 Check MONGODB_TROUBLESHOOTING.md for detailed help\n');

    process.exit(1);
  } finally {
    // Always close connection
    await mongoose.connection.close();
    console.log('Connection closed.\n');
    console.log('='.repeat(60) + '\n');
  }
}

// Run the test
testConnection();
