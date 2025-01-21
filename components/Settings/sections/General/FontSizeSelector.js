import Button from "@components/ui/Button";
import { Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function FontSizeSelector({ editor, defaultFontSize }) {
	const fontSize = editor?.getAttributes("textStyle")?.fontSize
		? +editor?.getAttributes("textStyle")?.fontSize?.replace("px", "")
		: +defaultFontSize.replace("px", "");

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
	const fontSizes = [20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64];
	const incrementFontSize = () => {
		if (isOpen) setIsOpen(false);

		if (fontSize < 64) {
			const newFontSize = fontSize + 1;
			editor.chain().focus().setFontSize(`${newFontSize}px`).run();
		}
	};

	const decrementFontSize = () => {
		if (isOpen) setIsOpen(false);
		if (fontSize > 20) {
			const newFontSize = fontSize - 1;
			editor.chain().focus().setFontSize(`${newFontSize}px`).run();
		}
	};
	return (
		<div className="relative" ref={dropdownRef}>
			<div className="flex items-center gap-1">
				<Button
					title="increment"
					className="!p-1 font-bold  !rounded-full"
					onClick={incrementFontSize}
					disabled={fontSize >= 64}
					tabIndex={-1}
				>
					<Plus />
				</Button>
				<div
					title="font sizes"
					className="text-base bg-white text-blue rounded-lg p-1 cursor-pointer"
					onClick={() => setIsOpen((prevIsOpen) => !prevIsOpen)}
				>
					{fontSize}
				</div>
				<Button
					title="decrement"
					className="!p-1 font-bold !rounded-full"
					onClick={decrementFontSize}
					disabled={fontSize <= 20}
					tabIndex={-1}
				>
					<Minus />
				</Button>
			</div>
			{isOpen && (
				<div className="absolute w-fit h-fit bg-white rounded-lg left-1/2 -top-[45px] -translate-x-1/2 translate-y-1/2 shadow-lg z-20 border border-[#CFCFCF] text-black">
					<div
						className="relative max-h-[192px] overflow-y-auto overscroll-contain scroll-smooth scrollbar"
						dir="ltr"
					>
						<div className="flex flex-col gap-2 p-2 text-base">
							{fontSizes.map((size, index) => {
								const isActive = editor.isActive("textStyle", {
									fontSize: `${size}px`,
								});

								return (
									<button
										tabIndex={-1}
										key={index}
										onClick={() =>
											editor.chain().focus().setFontSize(`${size}px`).run()
										}
										className={`py-1 px-2 hover:bg-blue hover:bg-opacity-40 hover:shadow-md rounded-lg ${
											isActive ? "bg-blue shadow-md text-white" : ""
										}`}
									>
										{size}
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
