import Button from "@components/ui/Button";
import { Redo2 as Undo, Undo2 as Redo, BookType } from "lucide-react";
import ColorSelector from "./ColorSelector";
import FontSelector from "./FontSelector";

export default function Menu({ editor }) {
	const handleMouseDown = (event) => {
		if (event.target.closest("select")) return;
		event.preventDefault();
	};
	return (
		<div
			className="bg-blue border-r border-l border-blue text-white rounded-t-lg py-1 ~px-2/4 flex h-fit ~gap-1/3"
			onMouseDown={handleMouseDown}
		>
			<div className="flex ~gap-1/3">
				{/* UNDO */}
				<Button
					className="!py-1 !~px-1/2"
					onClick={() => editor.chain().focus().undo().run()}
					disabled={!editor.can().chain().focus().undo().run()}
					tabIndex={-1}
				>
					<Undo />
				</Button>
				{/* REDO */}
				<Button
					className="!py-1 !~px-1/2"
					onClick={() => editor.chain().focus().redo().run()}
					disabled={!editor.can().chain().focus().redo().run()}
					tabIndex={-1}
				>
					<Redo />
				</Button>
			</div>
			<hr className="border-l   h-full opacity-30" />

			<div className="flex ~gap-1/3">
				{/* COLOR */}
				<ColorSelector editor={editor} />
				{/* BOLD */}
				<Button
					className={`!py-1 !px-3 font-bold text-m
						${editor.isFocused && editor.isActive("bold") ? "is-active" : ""}`}
					onClick={() => editor.chain().focus().toggleBold().run()}
					disabled={!editor.can().chain().focus().toggleBold().run()}
					tabIndex={-1}
				>
					B
				</Button>
			</div>
			<hr className="border-l  h-full opacity-30" />
			{/* HEADINGS */}
			<label
				className="relative group flex h-full rounded-lg overflow-hidden "
				htmlFor="headings"
			>
				<select
					id="headings"
					tabIndex={-1}
					className={` bg-inherit text-base font-semibold focus:outline-none z-10 ${
						editor.isActive("heading", { level: 1 }) ||
						editor.isActive("heading", { level: 2 }) ||
						editor.isActive("heading", { level: 3 })
							? "is-active"
							: ""
					}`}
					value={
						editor.isActive("heading", { level: 1 })
							? 1
							: editor.isActive("heading", { level: 2 })
							? 2
							: editor.isActive("heading", { level: 3 })
							? 3
							: editor.isActive("paragraph")
							? 4
							: ""
					}
					onChange={(e) => {
						const level = Number(e.target.value);
						if (level === 4) {
							editor.chain().focus().setParagraph().run();
						} else {
							editor.chain().focus().toggleHeading({ level }).run();
						}
					}}
				>
					<option value={1}>כותרת 1</option>
					<option value={2}>כותרת 2</option>
					<option value={3}>כותרת 3</option>
					<option value={4}>טקסט</option>
				</select>
				<span className="absolute w-full h-full top-0 left-0 bg-black opacity-0   transition-opacity duration-300 group-hover:opacity-10   " />
			</label>

			<FontSelector editor={editor} />
		</div>
	);
}
