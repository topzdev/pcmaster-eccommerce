import React, { Fragment } from 'react';
import alter from '../../resources/images/pc-master-welcome.jpg';
import banner3 from '../../resources/images/banner-3.jpg';
import banner4 from '../../resources/images/banner-4.jpg';
import banner5 from '../../resources/images/banner-5.jpg';
import banner6 from '../../resources/images/banner-6.jpg';
import banner7 from '../../resources/images/banner-7.jpg';
import banner8 from '../../resources/images/banner-8.jpg';
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';

const banners = [banner4, banner6, banner7, banner5, banner3, banner8];

const Banner = () => {
	return (
		<Fragment>
			<div className='carousel__mobile'>
				<img src={alter} alt='Welcome to pc master mobile users!' draggable />
			</div>

			<div className='carousel'>
				<OwlCarousel
					className='carousel__list'
					loop={true}
					margin={0}
					nav
					items={1}
					autoplay={'true'}
					dot={'false'}
					animateOut={'fadeOut'}
					animateIn={'fadeIn'}
					autoplayTimeout={5000}
					mouseDrag={true}
					navClass={[
						'nav-carousel nav-banner-left',
						'nav-carousel nav-banner-right'
					]}
					autoHeightClass={true}
				>
					{banners.map((src, idx) => (
						<li className='carousel__item' key={idx}>
							<img src={src} alt='carousel' draggable={false} />
						</li>
					))}
				</OwlCarousel>
			</div>
		</Fragment>
	);
};

export default Banner;
