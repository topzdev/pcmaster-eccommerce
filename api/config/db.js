const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = async (retries = 20) => {
	for (let i = 1; i <= retries; i++) {
		try {
			await mongoose.connect(process.env.MONGO_URI, {
				useNewUrlParser: true,
				useCreateIndex: true,
				useFindAndModify: false,
				useUnifiedTopology: true
			});
			console.log('MongoDB Connected');
			return;
		} catch (err) {
			console.error(`MongoDB connection failed (${i}/${retries}): ${err.message}`);
			if (i === retries) process.exit(1);
			await new Promise(resolve => setTimeout(resolve, 2000));
		}
	}
};

module.exports = connectDB;
