import Button from "@components/ui/Button";
import { BookType } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function FontSelector({ editor }) {
	const [isOpen, setIsOpen] = useState(false);

	const fonts = [
		{ name: "אריאל", identifier: "Arial" },
		{ name: "דוד", identifier: "David Libre" },
		{ name: "רוביק", identifier: "Rubik" },
		{ name: "אלף", identifier: "Alef" },
	];
	const dropdownRef = useRef(null);
	useEffect(() => {
		const handleClickOutside = (event) => {
			const eventPath = event.composedPath();
			if (!eventPath.includes(dropdownRef.current)) {
				setIsOpen(false);
			}
		};
		window.addEventListener("click", handleClickOutside);
		return () => {
			window.removeEventListener("click", handleClickOutside);
		};
	}, []);
	const anyFontActive = fonts.some(({ identifier }) =>
		editor.isActive("textStyle", { fontFamily: identifier })
	);
	return (
		<div className="relative" ref={dropdownRef}>
			<Button
				title="fonts"
				tabIndex={-1}
				className={`!py-1 !~px-1/2 w-fit h-full ${
					anyFontActive ? "is-active" : ""
				}`}
				onClick={() => setIsOpen((prevIsOpen) => !prevIsOpen)}
			>
				<BookType />
			</Button>
			{isOpen && (
				<div
					className={`absolute w-fit h-fit bg-white rounded-lg left-1/2 -top-[50px] -translate-x-1/2 translate-y-1/2  shadow-lg z-20 border border-[#CFCFCF] text-black ${
						fonts.length > 4 ? "pr-2" : ""
					}`}
				>
					<div
						className="relative max-h-[192px] overflow-y-auto overscroll-contain scroll-smooth scrollbar"
						dir="ltr"
					>
						<div className="flex flex-col gap-2 p-2 text-base">
							{/* Font Buttons */}
							{fonts.map(({ name, identifier }) => {
								const isActive = editor.isActive("textStyle", {
									fontFamily: identifier,
								});

								return (
									<button
										tabIndex={-1}
										key={identifier}
										onClick={() =>
											isActive
												? editor.chain().focus().unsetFontFamily().run()
												: editor.chain().focus().setFontFamily(identifier).run()
										}
										className={`py-1 px-2 hover:bg-blue hover:bg-opacity-40 hover:shadow-md rounded-lg ${
											isActive ? "bg-blue shadow-md text-white" : ""
										}`}
									>
										{name}
									</button>
								);
							})}
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
