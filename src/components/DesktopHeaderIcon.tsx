"use client";

import { Tooltip, TooltipProvider } from "@/components/ui/tooltip";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeSwitcher } from "./ThemeSwitcher"; // مسیر صحیح را وارد کنید

// آدرس فایل‌ها (مسیرهای صحیح داخل public را بررسی کنید)
const cartIcon = "/icons/cart.png";
const cartIconLight = "/icons/cart-light.png";
const phoneIcon = "/icons/phone.png";
const phoneIconLight = "/icons/phone-light.png";
const profileIcon = "/icons/profile.png";
const profileIconLight = "/icons/profile-light.png";

export default function DesktopHeaderIcon() {
	const { resolvedTheme } = useTheme();
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	if (!mounted) return null;

	const isDark = resolvedTheme === "dark";

	return (
		<TooltipProvider>
			<div className="flex gap-12 max-md:gap-4">
				<ThemeSwitcher classname="max-sm:hidden"/>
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

				{/* تماس با ما */}
				<Tooltip content="تماس با ما" side="bottom" className="">
					<a
						href="tel:+1234567890"
						className="rounded-md transition-colors hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-400 max-md:hidden dark:hover:bg-neutral-800 dark:focus:ring-neutral-600"
						aria-label="تماس با ما"
					>
						<Image
							src={isDark ? phoneIconLight : phoneIcon}
							alt="تماس"
							width={24}
							height={24}
							className="size-6 max-md:hidden"
						/>
					</a>
				</Tooltip>

				{/* دکمه تغییر تم */}
			</div>
		</TooltipProvider>
	);
}
