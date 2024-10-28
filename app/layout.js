import "@styles/globals.css";
import { Bounce, ToastContainer } from "react-toastify";
import "react-toastify/ReactToastify.css";
import "react-toastify/dist/ReactToastify.css";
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
			<body className="antialiased">
				<ToastContainer
					className="!font-main text-base"
					position="bottom-right"
					autoClose={3000}
					hideProgressBar={false}
					limit={4}
					newestOnTop
					closeOnClick
					rtl
					pauseOnFocusLoss={false}
					draggable
					pauseOnHover
					theme="light"
					transition={Bounce}
				/>
				<main className="w-full h-full ">{children}</main>
			</body>
		</html>
	);
}
