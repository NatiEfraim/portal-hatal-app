import Button from "@components/ui/Button";
import { Redo2 as Undo, Undo2 as Redo, RemoveFormatting } from "lucide-react";
import ColorSelector from "./ColorSelector";
import FontSelector from "./FontSelector";
import FontSizeSelector from "./FontSizeSelector";

export default function Menu({ editor, defaultFontSize }) {
	const handleMouseDown = (event) => {
		event.preventDefault();
	};

	return (
		<div
			className="bg-blue border-r border-l border-blue text-white rounded-t-lg py-1 ~px-0/4 flex h-fit items-center ~gap-1/2"
			onMouseDown={handleMouseDown}
		>
			<div className="flex ~gap-1/2">
				{/* UNDO */}
				<Button
					title="undo"
					className="!py-1 !~px-1/2"
					onClick={() => editor.chain().focus().undo().run()}
					disabled={!editor.can().chain().focus().undo().run()}
					tabIndex={-1}
				>
					<Undo />
				</Button>
				{/* REDO */}
				<Button
					title="redo"
					className="!py-1 !~px-1/2"
					onClick={() => editor.chain().focus().redo().run()}
					disabled={!editor.can().chain().focus().redo().run()}
					tabIndex={-1}
				>
					<Redo />
				</Button>
			</div>
			<hr className="border-l   h-full opacity-30" />

			<div className="flex ~gap-1/2">
				{/* COLOR */}
				<ColorSelector editor={editor} />
				{/* BOLD */}
				<Button
					title="bold"
					className={`!py-1 !~px-2/3 font-bold text-m
						${editor.isFocused && editor.isActive("bold") ? "is-active" : ""}`}
					onClick={() => editor.chain().focus().toggleBold().run()}
					disabled={!editor.can().chain().focus().toggleBold().run()}
					tabIndex={-1}
				>
					B
				</Button>
			</div>
			<hr className="border-l  h-full opacity-30" />
			{/* FONTSIZE */}
			<div className="flex">
				<FontSizeSelector editor={editor} defaultFontSize={defaultFontSize} />
				<FontSelector editor={editor} />
				<Button
					title="clear formatting"
					className="!p-1"
					onClick={() => {
						editor.commands.unsetAllMarks();
					}}
				>
					<RemoveFormatting />
				</Button>
			</div>
		</div>
	);
}
