/** @type {import('tailwindcss').Config} */
import fluid, { extract, screens, fontSize } from "fluid-tailwind";
module.exports = {
	content: {
		files: [
			"./pages/**/*.{js,ts,jsx,tsx,mdx}",
			"./components/**/*.{js,ts,jsx,tsx,mdx}",
			"./app/**/*.{js,ts,jsx,tsx,mdx}",
		],
		extract,
	},
	theme: {
		screens,
		fontSize,
		extend: {
			screens: {
				screenXS: { raw: "(min-width: 20rem)" }, // 320px
				screenS: { raw: "(min-width: 38.4375rem)" }, // 615px
				settingsMenuSmall: { raw: "(min-width: 43.125rem)" }, // 690px
				settingsMenuShort: { raw: "(min-width: 56.6875rem)" }, // 907px
				settingsMenuNormal: { raw: "(min-width: 72.8125rem)" }, // 1165px
				screenFold: { raw: "(min-width: 82.1875rem)" }, // 1315px
				screenN: { raw: "(min-width: 118.75rem)" }, // 1900px
				screenL: { raw: "(min-width: 120rem)" }, // 1921px
				screen24: { raw: "(min-height: 64.375rem)" }, // 1030px
				screen27: { raw: "(min-height: 75rem)" }, // 1200px
			},
			colors: {
				// refined, calmer palette (same token names, so every screen updates together)
				dark: "#0F172A",
				blue: "#2563EB",
				lightBlue: "#93C5FD",
				settingsBg: "#F8FAFC",
				gray: "#CBD5E1",
				lightGray: "#64748B",
				red: "#DC2626",
				lightRed: "#FEF2F2",
				green: "#16A34A",
				lightGreen: "#16A34A1A",
				// new neutral tokens
				navy: "#0B1B3F",
				line: "#E2E8F0",
				canvas: "#F1F5F9",
				primarySoft: "#EFF6FF",
			},
			fontSize: {
				sm: "0.875rem", // 14px
				base: "1rem", // 16px
				m: "1.125rem", // 18px
				ml: "1.375rem", // 22px
				slg: "1.625rem", // 26px
				lg: "1.875rem", // 30px
				xl: "2.5rem", // 40px
				"2xl": "3.5rem", // 56px
			},
			fontFamily: {
				main: "IBM Plex Sans Hebrew",
			},
			boxShadow: {
				hero: "0 30px 60px -20px rgba(2, 8, 23, 0.6)",
				card: "0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 16px rgba(15, 23, 42, 0.06)",
				popup: "0 24px 64px -12px rgba(15, 23, 42, 0.28)",
				lift: "0 12px 32px -8px rgba(15, 23, 42, 0.18)",
			},
			borderRadius: {
				"4xl": "2rem",
			},
		},
	},
	plugins: [fluid],
};
