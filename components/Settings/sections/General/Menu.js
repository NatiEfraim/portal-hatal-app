import Button from "@components/ui/Button";
import { Redo2 as Undo, Undo2 as Redo } from "lucide-react";
import ColorSelector from "./ColorSelector";

export default function Menu({ editor }) {
	return (
		<div className="bg-blue border-r border-l border-blue text-white rounded-t-lg py-1 px-4 flex h-fit gap-3">
			<div className="flex gap-3">
				{/* UNDO */}
				<Button
					className="!py-1 !px-2"
					onClick={() => editor.chain().focus().undo().run()}
					disabled={!editor.can().chain().focus().undo().run()}
				>
					<Undo />
				</Button>
				{/* REDO */}
				<Button
					className="!py-1 !px-2"
					onClick={() => editor.chain().focus().redo().run()}
					disabled={!editor.can().chain().focus().redo().run()}
				>
					<Redo />
				</Button>
			</div>
			<hr className="border-l   h-full opacity-30" />

			<div className="flex gap-3">
				{/* COLOR */}
				<ColorSelector editor={editor} />
				{/* BOLD */}
				<Button
					className={`!py-1 !px-3 font-bold text-m
						${editor.isFocused && editor.isActive("bold") ? "is-active" : ""}`}
					onClick={() => editor.chain().focus().toggleBold().run()}
					disabled={!editor.can().chain().focus().toggleBold().run()}
				>
					B
				</Button>
			</div>
			<hr className="border-l  h-full opacity-30" />
			{/* HEADINGS */}
			<select
				className={`bg-inherit text-base font-semibold focus:outline-none rounded-lg ${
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
				<option value={1}>כותרת מרכזית</option>
				<option value={2}>כותרת משנית</option>
				<option value={3}>טקסט גדול</option>
				<option value={4}>טקסט</option>
			</select>
		</div>
	);
}
