import Button from "@components/ui/Button";

import { ChevronDown } from "lucide-react";
import { useRef, useState } from "react";

export default function ColorSelector({ editor }) {
	const [isOpen, setIsOpen] = useState(false);
	const dropdownRef = useRef(null);
	const currentColor = editor.getAttributes("textStyle").color;
	console.log("currentColor: " + currentColor);
	const handleBlur = (e) => {
		if (dropdownRef.current && !dropdownRef.current.contains(e.relatedTarget)) {
			setIsOpen(false); // Close the dropdown only if clicking outside
		}
	};
	return (
		<div className="relative">
			<Button
				tabIndex={-1}
				className={` !p-1 w-fit h-full
					${
						editor.isFocused &&
						currentColor &&
						editor.isActive("textStyle", { color: currentColor })
							? "is-active"
							: ""
					}`}
				onClick={() => setIsOpen((prevIsOpen) => !prevIsOpen)}
				onBlur={handleBlur}
			>
				<div className=" flex flex-col items-center justify-center w-6 h-fit">
					<p className="text-m leading-none ">A</p>
					<div
						className=" w-full border border-white h-[6px] rounded-sm"
						style={{
							backgroundColor:
								editor.getAttributes("textStyle").color === "black"
									? "white"
									: editor.getAttributes("textStyle").color || "white",
						}}
					/>
				</div>

				<ChevronDown className="w-4 h-5" />
			</Button>
			{isOpen && (
				<div
					className="absolute  h-[120px] bg-white  rounded-lg -bottom-[70px] left-7 -translate-x-1/2 translate-y-1/2 shadow-lg z-20 border border-[#CFCFCF] max-h-[120px] overflow-y-auto scrollbar overscroll-contain scroll-smooth  "
					dir="ltr"
					ref={dropdownRef}
				>
					<div className="text-black  px-3 py-2 flex settingsMenuShort:flex-col items-center justify-center ">
						<div className="w-full h-full flex flex-col justify-center items-center gap-2 settingsMenuShort:flex-row">
							<button
								className="w-1/3 !p-1 flex flex-col items-center justify-center hover:brightness-90 disabled:opacity-40 disabled:pointer-events-none"
								onClick={() => {
									setIsOpen(false);
									editor.chain().focus().unsetColor().run();
								}}
								disabled={!currentColor}
							>
								<div className="w-16 h-14 border border-[#CFCFCF] rounded-md " />
								<p>דיפולטיבי</p>
							</button>
							<button
								className="w-1/3 !p-1 flex-col  items-center justify-center hover:brightness-90 disabled:opacity-40 disabled:pointer-events-none "
								onClick={() => {
									setIsOpen(false);
									editor.chain().focus().setColor("#2884F4").run();
								}}
								disabled={currentColor === "#2884F4"}
							>
								<div className="w-16 h-14 bg-blue rounded-md " />
								<p>כחול</p>
							</button>
							<button
								className="w-1/3 !p-1 flex flex-col items-center justify-center hover:brightness-90 disabled:opacity-40 disabled:pointer-events-none "
								onClick={() => {
									setIsOpen(false);
									editor.chain().focus().setColor("#71B1FF").run();
								}}
								disabled={currentColor === "#71B1FF"}
							>
								<div className="w-16 h-14 bg-lightBlue rounded-md " />
								<p className="">תכלת</p>
							</button>
						</div>
						{/* <span className="">צבע לבן רק בתצוגע</span> */}
					</div>
				</div>
			)}
		</div>
	);
}
