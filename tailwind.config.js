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
		},
	},
	plugins: [],
};
