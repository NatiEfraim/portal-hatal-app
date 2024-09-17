import "@styles/globals.css";
export const metadata = {
	title: "Portal Hatal",
	description: "A navigation portal for all things Hatal",
};

export default function RootLayout({ children }) {
	return (
		<html
			lang="he"
			dir="rtl"
		>
			<body className="antialiased">{children}</body>
		</html>
	);
}
