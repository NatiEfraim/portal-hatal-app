import Button from "@components/ui/Button";
import clsx from "clsx";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export default function ColorSelector({ editor }) {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div className="relative">
			<Button
				tabIndex={-1}
				className={clsx(" !p-1 w-fit h-full", {
					"is-active": editor.isActive("textStyle"),
				})}
				onClick={() => setIsOpen((prevIsOpen) => !prevIsOpen)}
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
				{isOpen ? (
					<ChevronUp className="w-4 h-5" />
				) : (
					<ChevronDown className="w-4 h-5" />
				)}
			</Button>
			{isOpen && (
				<div className="absolute w-fit h-fit bg-white  rounded-lg -bottom-[70px] left-7 -translate-x-1/2 translate-y-1/2 shadow-lg z-20 border border-[#CFCFCF]">
					<div className="text-black  px-3 py-2 flex flex-col  items-center justify-center">
						<div className="flex gap-2">
							<Button
								className=" !p-1 flex flex-col items-center justify-center "
								onClick={() => {
									setIsOpen(false);
									editor.chain().focus().setColor("#2884F4").run();
								}}
							>
								<div className="w-16 h-14 bg-blue rounded-md " />
								<p>כחול</p>
							</Button>
							<Button
								className="!p-1 flex flex-col items-center justify-center "
								onClick={() => {
									setIsOpen(false);
									editor.chain().focus().setColor("#71B1FF").run();
								}}
							>
								<div className="w-16 h-14 bg-lightBlue rounded-md " />
								<p className="">תכלת</p>
							</Button>

							<Button
								className="!p-1 flex flex-col items-center justify-center "
								onClick={() => {
									setIsOpen(false);
									editor.chain().focus().unsetColor().run();
								}}
							>
								<div className="w-16 h-14 border border-[#CFCFCF] rounded-md " />
								<p>דיפולטיבי</p>
							</Button>
						</div>
						{/* <span className="">צבע לבן רק בתצוגע</span> */}
					</div>
				</div>
			)}
		</div>
	);
}
