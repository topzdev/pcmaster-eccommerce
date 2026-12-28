require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const fileUpload = require('express-fileupload');
const cloudinary = require('cloudinary').v2;
const path = require('path');
const { ensureUploadDir, uploadDir } = require('./utils/localUpload');
const app = express();
//Connect to DB
connectDB();

ensureUploadDir();

//Cloudinary Config (unused when USE_LOCAL_UPLOADS=1)
cloudinary.config({
	cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
	api_key: process.env.CLOUDINARY_API_KEY,
	api_secret: process.env.CLOUDINARY_API_SECRET
});

//Init Middleware
app.use(cors());
app.use(
	fileUpload({
		useTempFiles: true
	})
);
app.use(express.json({ extended: true }));
app.use('/uploads', express.static(uploadDir));

//Defining the routes
app.get('/', function(req, res) {
	return res.status(200).json({ msg: 'PC Master local API' });
});
app.get('/health', function(req, res) {
	return res.status(200).json({ ok: true });
});
app.use('/api/product/', require('./routes/product'));
app.use('/api/user/', require('./routes/users'));
app.use('/api/auth/', require('./routes/auth'));
app.use('/api/options/', require('./routes/options'));

//For production build
if (process.env.NODE_ENV === 'production') {
	app.use(express.static('client/build'));

	app.get('*', (req, res) =>
		res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'))
	);
}

const PORT = process.env.PORT || 3321;

app.listen(PORT, '0.0.0.0', () => console.log(`Server started at ${PORT}`));
