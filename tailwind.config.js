/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		"./pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			screens: {
				screenS: { raw: "(min-width: 615px)" },
				screenN: { raw: "(min-width: 1900px)" },
				screenL: { raw: "(min-width: 1921px)" },
			},
			colors: {
				dark: "#2C2A2A",
				blue: "#2884F4",
				lightBlue: "#71B1FF",
			},
			fontSize: {
				base: "20px",

				m: "24px",
				ml: "28px",
				slg: "32x",
				lg: "40px",
				xl: "48px",
				"2xl": "64px",
			},
			fontFamily: {
				main: "IBM Plex Sans Hebrew",
			},
		},
	},
	plugins: [],
};
