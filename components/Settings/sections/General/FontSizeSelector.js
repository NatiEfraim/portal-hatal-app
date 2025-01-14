import Button from "@components/ui/Button";
import { Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function FontSizeSelector({ editor }) {
	const [fontSize, setFontSize] = useState(() => {
		return editor?.getAttributes("textStyle")?.fontSize
			? Number(editor?.getAttributes("textStyle")?.fontSize?.replace("px", ""))
			: 20;
	});
	const [isOpen, setIsOpen] = useState(false);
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
	const incrementFontSize = () => {
		if (fontSize < 64) {
			setFontSize((prevFontSize) => prevFontSize + 1);
			editor.chain().focus().setFontSize(`${fontSize}px`).run();
		}
	};

	const decrementFontSize = () => {
		if (fontSize > 20) {
			setFontSize((prevFontSize) => prevFontSize - 1);
			editor.chain().focus().setFontSize(`${fontSize}px`).run();
		}
	};
	return (
		<div className="relative" ref={dropdownRef}>
			<div className="flex items-center gap-1">
				<Button
					className="!p-1 font-bold  !rounded-full"
					onClick={incrementFontSize}
					disabled={fontSize >= 64}
				>
					<Plus />
				</Button>
				<div
					className="text-base bg-white text-blue rounded-lg p-1 cursor-pointer"
					onClick={() => setIsOpen((prevIsOpen) => !prevIsOpen)}
				>
					{fontSize}
				</div>
				<Button
					className="!p-1 font-bold !rounded-full"
					onClick={decrementFontSize}
					disabled={fontSize <= 20}
				>
					<Minus />
				</Button>
			</div>
			{isOpen && (
				<div className="absolute w-fit h-fit bg-white rounded-lg left-1/2 -top-full -translate-x-1/2 translate-y-1/2 shadow-lg z-20 border border-[#CFCFCF] text-black">
					<div
						className="relative max-h-[192px] overflow-y-auto overscroll-contain scroll-smooth scrollbar"
						dir="ltr"
					>
						<div className="flex flex-col gap-2 p-2 text-base">
							{/* {fonts.map(({ name, identifier }) => {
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
							})} */}
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
