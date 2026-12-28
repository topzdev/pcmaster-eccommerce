const fs = require('fs');
const path = require('path');

const uploadDir = path.join(__dirname, '..', 'uploads');

const ensureUploadDir = () => {
	if (!fs.existsSync(uploadDir)) {
		fs.mkdirSync(uploadDir, { recursive: true });
	}
};

const publicApiUrl = () =>
	(process.env.PUBLIC_API_URL || 'http://127.0.0.1:3321').replace(/\/$/, '');

const saveLocalImages = async images => {
	ensureUploadDir();
	const saved = [];

	for (const image of images) {
		const ext = path.extname(image.name || '') || '.jpg';
		const filename = `local-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
		const dest = path.join(uploadDir, filename);
		await fs.promises.copyFile(image.tempFilePath, dest);
		saved.push({
			public_id: filename,
			url: `${publicApiUrl()}/uploads/${filename}`,
			secure_url: `${publicApiUrl()}/uploads/${filename}`
		});
	}

	return saved;
};

const deleteLocalImages = async publicIds => {
	ensureUploadDir();
	for (const id of publicIds || []) {
		if (!id) continue;
		const filename = path.basename(String(id));
		const dest = path.join(uploadDir, filename);
		if (fs.existsSync(dest)) {
			await fs.promises.unlink(dest);
		}
	}
	return { type: 'success' };
};

module.exports = {
	uploadDir,
	ensureUploadDir,
	saveLocalImages,
	deleteLocalImages
};
