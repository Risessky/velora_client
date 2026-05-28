"use client";

import DesktopHeaderIcon from "../DesktopHeaderIcon";
import MobileMenu from "./MobileMenu";
import SearchProduct from "./SearchProduct";

export default function Header() {
	return (
		<>
			{/* Layout مخصوص موبایل */}
			<div className="block md:hidden">
				<div className="flex items-center justify-between px-4 pt-6">
					<h1 className="text-3xl font-thin text-neutral-950">VELORA</h1>
					<MobileMenu />
				</div>
				<div className="flex justify-center px-4 pb-4">
					<SearchProduct />
				</div>
			</div>

			{/* Layout مخصوص دسکتاپ) */}
			<div className="hidden md:flex md:items-center md:justify-between md:px-5 md:pt-6">
				<SearchProduct />
				<h1 className="text-4xl font-thin text-neutral-950">VELORA</h1>
				<DesktopHeaderIcon />
			</div>
		</>
	);
}
