// src/components/ThemeSwitcher.tsx
"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeSwitcher({classname=""}) {
	const { theme, setTheme } = useTheme();
	const [mounted, setMounted] = useState(false);

	// برای جلوگیری از خطای hydration، کامپوننت فقط بعد از لود اولیه در سمت کاربر رندر می‌شود
	useEffect(() => {
		setMounted(true);
	}, []);

	if (!mounted) {
		// در حالت هیدریشن، یک جا خالی یا placeholder نمایش بدهید
		return <div className="size-6" />;
	}

	const toggleTheme = () => {
		// فقط بین light و dark چرخش کن
		if (theme === "light") {
			setTheme("dark");
		} else {
			setTheme("light");
		}
	};

	// آیکون مناسب بر اساس تم فعلی نمایش داده می‌شود
	const getIcon = () => {
		if (theme === "dark") return <Moon className="size-6" />;
		return <Sun className="size-6" />; // light یا system (که اولیه system هست)
	};

	return (
		<button
			onClick={toggleTheme}
			className={`flex items-center justify-center rounded-md  transition-all hover:bg-gray-200 dark:hover:bg-gray-700 ${classname}`}
			aria-label="تغییر تم"
		>
			{getIcon()}
		</button>
	);
}
