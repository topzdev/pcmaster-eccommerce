import React, { Fragment, useState } from 'react';
//Dropdowns
import SearchBar from '../search/SearchBar';
import MenuList from './MenuList';
import BackDrop from '../../utils/Backdrop';
import drpComputer from '../../../resources/images/drp-computer.jpg';
import drpComponents from '../../../resources/images/drp-computer.jpg';
import drpPeripherals from '../../../resources/images/drp-peripherals.jpg';
import drpNet from '../../../resources/images/drp-netdevices.jpg';
import drpAccessories from '../../../resources/images/drp-acessories.jpg';
import drpGadgets from '../../../resources/images/drp-gadgets.jpg';

const MenuBar = ({ show, setShow }) => {
	const menu = [
		{
			title: 'Computer',
			img: drpComputer,
			item: ['Desktop PC', 'Notebooks', 'Mini PC', 'Diskless PC', 'Software']
		},
		{
			title: 'Components',
			img: drpComponents,
			item: [
				'Processor',
				'Motherboard',
				'Graphics Card',
				'Memory',
				'Power Supply',
				'Hard Drive',
				'Casing',
				'Sound Card',
				'Lan Card',
				'Optical Drive'
			]
		},
		{
			title: 'Peripherals',
			img: drpPeripherals,
			item: [
				'Displays',
				'Audio',
				'Keyboard/Mouse',
				'Office Furniture',
				'Printer/Scanner/Inks',
				'Surveillance/CCTV',
				'UPS/AVR',
				'Webcam'
			]
		},
		{
			title: 'Net Devices',
			img: drpNet,
			item: [
				'Access Point/Range Extender',
				'Adaptor',
				'Router',
				'Switch',
				'UTP Cable',
				'Network Attached Storage'
			]
		},
		{
			title: 'Accessories',
			img: drpAccessories,
			item: [
				'Batteries and Chargers',
				'Cables',
				'Cooling Solutions',
				'Cleaning Solutions',
				'HDD Dock / Enclosure / Caddy',
				'Lightings',
				'Memory Devices',
				'Sleeves / Bags',
				'USB Hub / Card Reader'
			]
		},
		{
			title: 'Gadgets',
			img: drpGadgets,
			item: [
				'Digital Camera',
				'Media Player',
				'Mobile',
				'Mobile Accessories',
				'Mining',
				'Wellness'
			]
		}
	];

	const closeNav = () => {
		setShow(false);
	};

	return (
		<Fragment>
			<div className={`menu ${show ? 'menu-show' : ''}`}>
				<div className='menu__search'>
					<SearchBar />
				</div>
				<ul className='menu__list'>
					{menu.map(item => (
						<MenuList key={item.title} list={item} closeNav={closeNav} />
					))}
				</ul>
			</div>
			<BackDrop
				zIndex={10}
				show={show}
				className={'menu-backdrop'}
				onHide={closeNav}
			/>
		</Fragment>
	);
};

export default MenuBar;
