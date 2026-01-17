require('dotenv').config();
const mongoose = require('mongoose');

async function testConnection() {
    console.log('Testing connection to:', process.env.MONGODB_URI ? 'URI found' : 'URI MISSING');
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('SUCCESS: Connected to MongoDB');

        const db = mongoose.connection.db;
        const collections = await db.listCollections().toArray();
        console.log('Collections in database:', collections.map(c => c.name));

        process.exit(0);
    } catch (err) {
        console.error('FAILURE: Connection error details:');
        console.error(err);
        process.exit(1);
    }
}

testConnection();
