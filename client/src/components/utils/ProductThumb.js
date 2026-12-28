import React from 'react';
import { Image, Transformation } from 'cloudinary-react';

const srcFromImg = img => {
	if (!img) return '';
	if (typeof img === 'string') return img;
	if (img.url) return img.url;
	if (img.secure_url) return img.secure_url;
	return '';
};

const ProductThumb = ({ img, className, alt, hover }) => {
	const entry = Array.isArray(img) ? img[hover ? 1 : 0] : img;
	const src = srcFromImg(entry);

	if (src) {
		return <img className={className} src={src} alt={alt || ''} draggable={false} />;
	}

	if (entry && entry.public_id) {
		return (
			<Image className={className} publicId={entry.public_id} alt={alt || ''}>
				<Transformation quality='auto:low' />
			</Image>
		);
	}

	return <img className={className} src='/placeholders/part.svg' alt={alt || ''} draggable={false} />;
};

export default ProductThumb;
