require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const Category = require('./model/Category');
const SubCategory = require('./model/SubCategory');
const Brand = require('./model/Brand');
const Tags = require('./model/Tags');
const Variety = require('./model/Variety');
const Product = require('./model/Product');
const User = require('./model/User');
const AdminUser = require('./model/AdminUser');

const img = (file, altFile) => [
	{ url: `/placeholders/${file}`, public_id: `local-${file}` },
	{ url: `/placeholders/${altFile || file}`, public_id: `local-${altFile || file}-alt` }
];

const categories = [
	'computer',
	'components',
	'peripherals',
	'net devices',
	'accessories',
	'gadgets'
];

const subcategories = [
	{ category: 'computer', title: 'desktop pc' },
	{ category: 'computer', title: 'notebooks' },
	{ category: 'components', title: 'processor' },
	{ category: 'components', title: 'motherboard' },
	{ category: 'components', title: 'graphics card' },
	{ category: 'components', title: 'memory' },
	{ category: 'components', title: 'power supply' },
	{ category: 'components', title: 'hard drive' },
	{ category: 'peripherals', title: 'displays' },
	{ category: 'peripherals', title: 'keyboard/mouse' }
];

const brands = ['Northline', 'Voltara', 'Hexbyte', 'Aetheron', 'CircuitBay', 'Lumenforge'];
const tags = ['new', 'featured', 'budget', 'gaming'];
const varieties = [
	{ subcategory: 'motherboard', title: 'atx' },
	{ subcategory: 'graphics card', title: 'dual fan' },
	{ subcategory: 'processor', title: 'desktop' }
];

const products = [
	{
		name: 'Northline B550 Forge',
		barcode: 'HB-MB-1001',
		sku: 'NL-B550-FORGE',
		quantity: 12,
		brand: 'Northline',
		overview: 'A made-up ATX motherboard for local demo builds, with four memory slots and dual M.2.',
		price: 8490,
		img: img('board.svg', 'part.svg'),
		description: [
			{ title: 'Chipset', content: 'Demo B550-class chipset for hobby listings.' },
			{ title: 'Form factor', content: 'ATX board with reinforced PCIe slot.' }
		],
		category: 'components',
		subcategory: 'motherboard',
		variety: 'atx',
		tags: ['featured', 'gaming']
	},
	{
		name: 'Voltara Z690 Atlas',
		barcode: 'HB-MB-1002',
		sku: 'VT-Z690-ATLAS',
		quantity: 8,
		brand: 'Voltara',
		overview: 'Fictional Z690 board with Wi-Fi stub and a clean silver heatsink layout.',
		price: 12990,
		img: img('board.svg', 'part.svg'),
		description: [{ title: 'Memory', content: 'DDR4 demo kit support up to 128 GB.' }],
		category: 'components',
		subcategory: 'motherboard',
		variety: 'atx',
		tags: ['new']
	},
	{
		name: 'Hexbyte X570 Ridge',
		barcode: 'HB-MB-1003',
		sku: 'HX-X570-RIDGE',
		quantity: 6,
		brand: 'Hexbyte',
		overview: 'Hobby catalog X570-style board for AM4 demo processors.',
		price: 9990,
		img: img('board.svg', 'part.svg'),
		description: [{ title: 'Storage', content: 'Two M.2 slots in this made-up listing.' }],
		category: 'components',
		subcategory: 'motherboard',
		variety: 'atx',
		tags: ['budget']
	},
	{
		name: 'Aetheron GX 7800',
		barcode: 'HB-GPU-2001',
		sku: 'AE-GX-7800',
		quantity: 5,
		brand: 'Aetheron',
		overview: 'Made-up dual-fan graphics card used to exercise the product detail page.',
		price: 28990,
		img: img('gpu.svg', 'part.svg'),
		description: [
			{ title: 'Memory', content: '12 GB fictional GDDR6 for local demos.' },
			{ title: 'Cooling', content: 'Dual fan shroud, no real vendor claims.' }
		],
		category: 'components',
		subcategory: 'graphics card',
		variety: 'dual fan',
		tags: ['featured', 'gaming']
	},
	{
		name: 'CircuitBay Pixelstorm 12G',
		barcode: 'HB-GPU-2002',
		sku: 'CB-PX-12G',
		quantity: 7,
		brand: 'CircuitBay',
		overview: 'Second demo GPU so related products and search have more than one hit.',
		price: 24490,
		img: img('gpu.svg', 'part.svg'),
		description: [{ title: 'Power', content: 'Single 8-pin connector in this stub listing.' }],
		category: 'components',
		subcategory: 'graphics card',
		variety: 'dual fan',
		tags: ['gaming']
	},
	{
		name: 'Lumenforge Arc 6600',
		barcode: 'HB-GPU-2003',
		sku: 'LF-ARC-6600',
		quantity: 9,
		brand: 'Lumenforge',
		overview: 'Budget fictional GPU for 1080p demo builds.',
		price: 15990,
		img: img('gpu.svg', 'part.svg'),
		description: [{ title: 'Outputs', content: 'HDMI and DisplayPort placeholders.' }],
		category: 'components',
		subcategory: 'graphics card',
		variety: 'dual fan',
		tags: ['budget']
	},
	{
		name: 'Northline Hexa 5 5600',
		barcode: 'HB-CPU-3001',
		sku: 'NL-HX5-5600',
		quantity: 15,
		brand: 'Northline',
		overview: 'Six-core made-up desktop processor for the home Processor showcase.',
		price: 7990,
		img: img('cpu.svg', 'part.svg'),
		description: [{ title: 'Cores', content: '6 cores / 12 threads, fictional clocks.' }],
		category: 'components',
		subcategory: 'processor',
		variety: 'desktop',
		tags: ['featured']
	},
	{
		name: 'Voltara Octa 7 5800',
		barcode: 'HB-CPU-3002',
		sku: 'VT-OC7-5800',
		quantity: 10,
		brand: 'Voltara',
		overview: 'Eight-core demo CPU paired with the motherboard listings.',
		price: 11490,
		img: img('cpu.svg', 'part.svg'),
		description: [{ title: 'TDP', content: '65 W placeholder value.' }],
		category: 'components',
		subcategory: 'processor',
		variety: 'desktop',
		tags: ['gaming']
	},
	{
		name: 'Hexbyte Quad 3 4100',
		barcode: 'HB-CPU-3003',
		sku: 'HX-QD3-4100',
		quantity: 20,
		brand: 'Hexbyte',
		overview: 'Entry demo processor for office-style builds.',
		price: 4290,
		img: img('cpu.svg', 'part.svg'),
		description: [{ title: 'Use', content: 'Everyday browsing and office apps.' }],
		category: 'components',
		subcategory: 'processor',
		variety: 'desktop',
		tags: ['budget']
	},
	{
		name: 'Aetheron Spark DDR4 16GB',
		barcode: 'HB-RAM-4001',
		sku: 'AE-DDR4-16',
		quantity: 25,
		brand: 'Aetheron',
		overview: '16 GB made-up DDR4 kit for the components listing.',
		price: 2890,
		img: img('ram.svg', 'part.svg'),
		description: [{ title: 'Speed', content: '3200 MT/s placeholder.' }],
		category: 'components',
		subcategory: 'memory',
		variety: '',
		tags: ['budget']
	},
	{
		name: 'CircuitBay Pulse DDR4 32GB',
		barcode: 'HB-RAM-4002',
		sku: 'CB-DDR4-32',
		quantity: 14,
		brand: 'CircuitBay',
		overview: '32 GB demo memory kit with a simple heat spreader.',
		price: 5490,
		img: img('ram.svg', 'part.svg'),
		description: [{ title: 'Kit', content: 'Two 16 GB sticks, fictional timings.' }],
		category: 'components',
		subcategory: 'memory',
		variety: '',
		tags: ['gaming']
	},
	{
		name: 'Lumenforge Watt 650',
		barcode: 'HB-PSU-5001',
		sku: 'LF-WATT-650',
		quantity: 11,
		brand: 'Lumenforge',
		overview: '650 W made-up power supply for complete component browsing.',
		price: 3990,
		img: img('part.svg', 'ram.svg'),
		description: [{ title: 'Rating', content: '80 Plus Bronze placeholder.' }],
		category: 'components',
		subcategory: 'power supply',
		variety: '',
		tags: ['budget']
	},
	{
		name: 'Northline Desk Mini',
		barcode: 'HB-PC-6001',
		sku: 'NL-DESK-MINI',
		quantity: 4,
		brand: 'Northline',
		overview: 'Compact made-up desktop so the Computer category is not empty.',
		price: 32990,
		img: img('part.svg', 'cpu.svg'),
		description: [{ title: 'Bundle', content: 'Demo mini PC with integrated graphics.' }],
		category: 'computer',
		subcategory: 'desktop pc',
		variety: '',
		tags: ['new']
	},
	{
		name: 'Voltara View 27',
		barcode: 'HB-MON-7001',
		sku: 'VT-VIEW-27',
		quantity: 9,
		brand: 'Voltara',
		overview: '27-inch fictional monitor for the Peripherals category.',
		price: 8990,
		img: img('part.svg', 'board.svg'),
		description: [{ title: 'Panel', content: 'IPS-style demo panel, 75 Hz placeholder.' }],
		category: 'peripherals',
		subcategory: 'displays',
		variety: '',
		tags: ['featured']
	}
];

const connectWithRetry = async (retries = 20) => {
	for (let i = 1; i <= retries; i++) {
		try {
			await mongoose.connect(process.env.MONGO_URI, {
				useNewUrlParser: true,
				useCreateIndex: true,
				useFindAndModify: false,
				useUnifiedTopology: true
			});
			return;
		} catch (err) {
			console.log(`Mongo not ready (attempt ${i}/${retries}): ${err.message}`);
			await new Promise(resolve => setTimeout(resolve, 2000));
		}
	}
	throw new Error('Could not connect to MongoDB for seeding');
};

const seed = async () => {
	await connectWithRetry();

	const existing = await Product.countDocuments();
	if (existing > 0 && process.env.SEED_FORCE !== '1') {
		console.log(`Seed skipped, ${existing} products already present`);
		await mongoose.disconnect();
		return;
	}

	await Promise.all([
		Category.deleteMany({}),
		SubCategory.deleteMany({}),
		Brand.deleteMany({}),
		Tags.deleteMany({}),
		Variety.deleteMany({}),
		Product.deleteMany({}),
		User.deleteMany({}),
		AdminUser.deleteMany({})
	]);

	await Category.insertMany(categories.map(title => ({ title })));
	await SubCategory.insertMany(subcategories);
	await Brand.insertMany(brands.map(title => ({ title })));
	await Tags.insertMany(tags.map(title => ({ title })));
	await Variety.insertMany(varieties);
	await Product.insertMany(products);

	const demoPassword = await bcrypt.hash('LocalDemo123!', 10);
	await User.create({
		firstname: 'Demo',
		lastname: 'Shopper',
		email: 'demo@example.test',
		password: demoPassword
	});

	const adminPassword = await bcrypt.hash('LocalAdmin123!', 10);
	await AdminUser.create({
		firstname: 'Demo',
		lastname: 'Admin',
		email: 'admin@example.test',
		password: adminPassword,
		role: 'admin'
	});

	console.log(`Seeded ${products.length} made-up products and local demo accounts`);
	await mongoose.disconnect();
};

seed().catch(err => {
	console.error(err);
	process.exit(1);
});
