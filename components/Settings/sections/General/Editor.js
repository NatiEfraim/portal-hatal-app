"use client";
import "@styles/tiptap.css";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import CharacterCount from "@tiptap/extension-character-count";
import Placeholder from "@tiptap/extension-placeholder";
import Button from "@components/ui/Button";

const Editor = ({ text, setText }) => {
	const limit = 300;
	const editor = useEditor({
		content: text,
		immediatelyRender: false,
		autofocus: true,
		editorProps: {
			attributes: {
				class:
					"prose prose-sm sm:prose lg:prose-lg xl:prose-2xl  focus:outline-none p-2",
			},
		},

		onUpdate: ({ editor }) => {
			setText(editor.getJSON());
		},
		extensions: [
			StarterKit,
			Placeholder.configure({ placeholder: "כתוב משהו..." }),
			CharacterCount.configure({
				limit,
			}),
		],
	});
	if (!editor) {
		return null;
	}
	const percentage = editor
		? Math.round((100 / limit) * editor.storage.characterCount.characters())
		: 0;

	return (
		<div className="w-ful flex-1 flex flex-col">
			<div className="bg-blue text-white rounded-t-lg p-2 flex h-fit gap-3">
				<div className="flex gap-3">
					<button>undo</button>
					<button>redo</button>
				</div>
				<hr className="border-l  h-full opacity-30" />
				<div>
					<Button>color</Button>
				</div>
				<hr className="border-l  h-full opacity-30" />
				<div className="flex gap-3">
					<button>Bold</button>
					<button>italic</button>
					<button>underline</button>
				</div>
				<hr className="border-l  h-full opacity-30" />
				<div>
					<select>
						<option>לבן</option>
						<option>תכלת</option>
						<option>כחול</option>
					</select>
				</div>
				<hr className="border-l  h-full opacity-30" />
				<div>
					<select>
						<option>רגיל</option>
						<option>דגש</option>
						<option>כותרת</option>
					</select>
				</div>
			</div>
			<div className="relative border-r border-l border-b rounded-b-lg h-full flex flex-col justify-between ">
				<EditorContent editor={editor} className="h-full" />

				<div
					className={`character-count flex items-center absolute bottom-1 left-2 select-none pointer-events-none  ${
						editor.storage.characterCount.characters() === limit
							? "character-count--warning"
							: ""
					}`}
				>
					<svg height="28" width="28" viewBox="0 0 20 20">
						<circle r="10" cx="10" cy="10" fill="#e9ecef" />
						<circle
							r="5"
							cx="10"
							cy="10"
							fill="transparent"
							stroke="currentColor"
							strokeWidth="10"
							strokeDasharray={`calc(${percentage} * 31.4 / 100) 31.4`}
							transform="rotate(-90) translate(-20)"
						/>
						<circle r="6" cx="10" cy="10" fill="white" />
					</svg>
					<span className="text-base">
						{editor?.storage?.characterCount.characters()} / {limit} תווים
					</span>
				</div>
			</div>
		</div>
	);
};

export default Editor;
