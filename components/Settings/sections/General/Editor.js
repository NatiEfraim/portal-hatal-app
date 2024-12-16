"use client";
import "@styles/tiptap.css";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import CharacterCount from "@tiptap/extension-character-count";
import Placeholder from "@tiptap/extension-placeholder";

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
			// Update the state whenever the editor content changes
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
			<div className="bg-blue text-white rounded-t-lg p-2 ">menu</div>
			<div className="relative border-r border-l border-b rounded-b-lg h-full flex flex-col justify-between ">
				<EditorContent editor={editor} className="h-full" />

				<div
					className="character-count flex items-center absolute bottom-1 left-2 select-none pointer-events-none 
				"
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
