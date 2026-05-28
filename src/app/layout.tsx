import { Providers } from "@/app/providers";
import type { Metadata } from "next";
import localFont from "next/font/local";
import React from "react";
import "./globals.css";

const shabnam = localFont({
	src: [
		{
			path: "../../public/fonts/Shabnam.woff2",
			weight: "400",
			style: "normal",
		},
		{
			path: "../../public/fonts/Shabnam-Bold.woff2",
			weight: "700",
			style: "normal",
		},
		{
			path: "../../public/fonts/Shabnam-Light.woff2",
			weight: "300",
			style: "normal",
		},
		{
			path: "../../public/fonts/Shabnam-Medium.woff2",
			weight: "500",
			style: "normal",
		},
	],
	variable: "--font-shabnam",
});

export const metadata: Metadata = {
	title: "فروشگاه ولورا",
	description: "فروشگاه آنلاین لباس",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="fa"
			dir="rtl"
			className={shabnam.variable}
			suppressHydrationWarning
		>
			<body className={shabnam.className}>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
