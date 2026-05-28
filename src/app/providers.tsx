// src/app/providers.tsx
"use client";

import { ThemeProvider } from "next-themes";
import React from "react";

export function Providers({ children }: { children: React.ReactNode }) {
	return (
		<ThemeProvider
			attribute="class" // با اضافه کردن کلاس 'dark' به تگ <html> کار می‌کند
			defaultTheme="system" // تم پیش‌فرض را به سیستم می‌سپارد
			enableSystem // گزینه سیستم را فعال می‌کند
			//   disableTransitionOnChange
		>
			{children}
		</ThemeProvider>
	);
}
