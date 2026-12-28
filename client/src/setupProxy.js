const proxy = require('http-proxy-middleware');

module.exports = function(app) {
	const target = process.env.API_PROXY_TARGET || 'http://127.0.0.1:3321';
	app.use(
		['/api', '/uploads'],
		proxy({
			target,
			changeOrigin: true
		})
	);
};
