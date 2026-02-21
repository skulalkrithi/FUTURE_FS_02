const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Use MongoDB URI from env variables, or fallback to local db
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/lead_management', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error connecting to MongoDB: ${error.message}`);
        // Exit process with failure
        process.exit(1);
    }
};

module.exports = connectDB;
