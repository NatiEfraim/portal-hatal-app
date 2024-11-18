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
				dark: "#2C2A2A",
				blue: "#2884F4",
				lightBlue: "#71B1FF",
				settingsBg: "#F6F6F6",
				gray: "#BEBEBE",
				lightGray: "#787878",
				red: "#DE1E1E",
				lightRed: "#FFF0F0",
				green: "#18BA33",
				lightGreen: "#18BA331A",
			},
			fontSize: {
				sm: "1.125rem", // 18px
				base: "1.25rem", // 20px
				m: "1.5rem", // 24px
				ml: "1.75rem", // 28px
				slg: "2rem", // 32px
				lg: "2.5rem", // 40px
				xl: "3rem", // 48px
				"2xl": "4rem", // 64px
			},
			fontFamily: {
				main: "IBM Plex Sans Hebrew",
			},
			boxShadow: {
				hero: "0px 0px 23.6px 5px rgba(8, 26, 101, 0.25)",
				card: "0px 2.4px 8.4px 0px #00000014",
				popup: "0px 0px 19.1px 0px #00000040",
			},
		},
	},
	plugins: [fluid],
};
