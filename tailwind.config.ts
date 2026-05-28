import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config = {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: "2rem",
			screens: {
				"2xl": "1400px",
			},
		},
		extend: {
			colors: {
				primary: {
					50: "var(--primary-50)",
					100: "var(--primary-100)",
					200: "var(--primary-200)",
					300: "var(--primary-300)",
					400: "var(--primary-400)",
					500: "var(--primary-500)",
					600: "var(--primary-600)",
					700: "var(--primary-700)",
					800: "var(--primary-800)",
					900: "var(--primary-900)",
					950: "var(--primary-950)",
				},
				neutral: {
					50: "var(--neutral-50)",
					100: "var(--neutral-100)",
					200: "var(--neutral-200)",
					300: "var(--neutral-300)",
					400: "var(--neutral-400)",
					500: "var(--neutral-500)",
					600: "var(--neutral-600)",
					700: "var(--neutral-700)",
					800: "var(--neutral-800)",
					900: "var(--neutral-900)",
					950: "var(--neutral-950)",
				},
				green: {
					50: "var(--green-50)",
					100: "var(--green-100)",
					200: "var(--green-200)",
					300: "var(--green-300)",
					400: "var(--green-400)",
					500: "var(--green-500)",
					600: "var(--green-600)",
					700: "var(--green-700)",
					800: "var(--green-800)",
					900: "var(--green-900)",
					950: "var(--green-950)",
				},
				yellow: {
					50: "var(--yellow-50)",
					100: "var(--yellow-100)",
					200: "var(--yellow-200)",
					300: "var(--yellow-300)",
					400: "var(--yellow-400)",
					500: "var(--yellow-500)",
					600: "var(--yellow-600)",
					700: "var(--yellow-700)",
					800: "var(--yellow-800)",
					900: "var(--yellow-900)",
					950: "var(--yellow-950)",
				},
				red: {
					50: "var(--red-50)",
					100: "var(--red-100)",
					200: "var(--red-200)",
					300: "var(--red-300)",
					400: "var(--red-400)",
					500: "var(--red-500)",
					600: "var(--red-600)",
					700: "var(--red-700)",
					800: "var(--red-800)",
					900: "var(--red-900)",
					950: "var(--red-950)",
				},
				black: "var(--black)",
				white: "var(--white)",
			},
			borderRadius: {},
			keyframes: {
				"accordion-down": {
					from: { height: "0" },
					to: { height: "var(--radix-accordion-content-height)" },
				},
				"accordion-up": {
					from: { height: "var(--radix-accordion-content-height)" },
					to: { height: "0" },
				},
			},
			animation: {
				"accordion-down": "accordion-down 0.2s ease-out",
				"accordion-up": "accordion-up 0.2s ease-out",
			},
			fontFamily: {
				sans: ["var(--font-shabnam)", ...defaultTheme.fontFamily.sans], // جایگزینی فونت پیش‌فرض
				shabnam: "var(--font-shabnam)", // کلاس اختصاصی برای فونت
			},
		},
	},
	plugins: [],
	// plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
