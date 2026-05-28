// components/MobileMenu.tsx
"use client";

import { Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ThemeSwitcher } from "../ThemeSwitcher";
import { Tooltip, TooltipProvider } from "./tooltip";

const profileIcon = "/icons/profile.png";
const profileIconLight = "/icons/profile-light.png";
const cartIcon = "/icons/cart.png";
const cartIconLight = "/icons/cart-light.png";
const phoneIcon = "/icons/phone.png";
const phoneIconLight = "/icons/phone-light.png";

export default function MobileMenu() {
	const [isOpen, setIsOpen] = useState(false);
	const { resolvedTheme } = useTheme();
	const isDark = resolvedTheme === "dark";

	const toggleMenu = () => setIsOpen(!isOpen);
	const closeMenu = () => setIsOpen(false);

	return (
		<>
			<div className="flex gap-4">
				<TooltipProvider>
					{/* پروفایل کاربری */}
					<Tooltip content="پروفایل کاربری" side="bottom">
						<Link
							href="/profile"
							className="rounded-md  transition-colors hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:hover:bg-neutral-800 dark:focus:ring-neutral-600"
							aria-label="پروفایل کاربری"
						>
							<Image
								src={isDark ? profileIconLight : profileIcon}
								alt="پروفایل"
								width={24}
								height={24}
								className="size-6"
							/>
						</Link>
					</Tooltip>

					{/* سبد خرید */}
					<Tooltip content="سبد خرید" side="bottom">
						<Link
							href="/cart"
							className="rounded-md  transition-colors hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:hover:bg-neutral-800 dark:focus:ring-neutral-600"
							aria-label="سبد خرید"
						>
							<Image
								src={isDark ? cartIconLight : cartIcon}
								alt="سبد خرید"
								width={24}
								height={24}
								className="size-6"
							/>
						</Link>
					</Tooltip>
				</TooltipProvider>

				{/* دکمه همبرگری */}
				<button
					onClick={toggleMenu}
					className="rounded-md transition-colors hover:bg-neutral-200 dark:hover:bg-neutral-800"
					aria-label="منو"
				>
					{isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
				</button>

				{/* پس‌زمینه تیره */}
				{isOpen && (
					<div
						className="fixed inset-0 z-40 bg-black/50 transition-opacity"
						onClick={closeMenu}
					/>
				)}

				{/* منوی کشویی از چپ */}
				<div
					className={`fixed left-0 top-0 z-50 h-full w-64 transform bg-white p-6 shadow-lg transition-transform duration-300 dark:bg-gray-900 ${
						isOpen ? "translate-x-0" : "-translate-x-full"
					}`}
				>
					<div className="flex flex-col gap-6">
						<button
							onClick={closeMenu}
							className="self-end rounded-md p-1 hover:bg-neutral-200 dark:hover:bg-neutral-800"
						>
							<X className="size-6" />
						</button>

						<nav className="flex flex-col gap-4">
							<Link
								href="/profile"
								onClick={closeMenu}
								className="flex items-center gap-3 rounded-md p-2 transition-colors hover:bg-neutral-200 dark:hover:bg-neutral-800"
							>
								<Image
									src={isDark ? profileIconLight : profileIcon}
									alt="پروفایل"
									width={24}
									height={24}
								/>
								<span>پروفایل کاربری</span>
							</Link>

							<Link
								href="/cart"
								onClick={closeMenu}
								className="flex items-center gap-3 rounded-md p-2 transition-colors hover:bg-neutral-200 dark:hover:bg-neutral-800"
							>
								<Image
									src={isDark ? cartIconLight : cartIcon}
									alt="سبد خرید"
									width={24}
									height={24}
								/>
								<span>سبد خرید</span>
							</Link>

							<a
								href="tel:+1234567890"
								onClick={closeMenu}
								className="flex items-center gap-3 rounded-md p-2 transition-colors hover:bg-neutral-200 dark:hover:bg-neutral-800"
							>
								<Image
									src={isDark ? phoneIconLight : phoneIcon}
									alt="تماس"
									width={24}
									height={24}
								/>
								<span>تماس با ما</span>
							</a>

							<div className="flex items-center gap-3  rounded-md p-2">
								<ThemeSwitcher />
								<span>تغییر تم</span>
							</div>
						</nav>
					</div>
				</div>
			</div>
		</>
	);
}
