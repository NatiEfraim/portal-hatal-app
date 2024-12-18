"use client";
import "@styles/tiptap.css";
import { useEditor, EditorContent } from "@tiptap/react";
import Heading from "@tiptap/extension-heading";
import Text from "@tiptap/extension-text";
import Paragraph from "@tiptap/extension-paragraph";
import Document from "@tiptap/extension-document";
import Bold from "@tiptap/extension-bold";
import { Color } from "@tiptap/extension-color";
import TextStyle from "@tiptap/extension-text-style";
import CharacterCount from "@tiptap/extension-character-count";
import Placeholder from "@tiptap/extension-placeholder";
import History from "@tiptap/extension-history";
import CharCounter from "./CharCounter";
import Menu from "./Menu";

const Editor = ({ text, setText }) => {
	const limit = 300;
	const editor = useEditor({
		content: text,
		immediatelyRender: false,
		autofocus: "end",
		editorProps: {
			attributes: {
				class:
					"prose prose-sm sm:prose lg:prose-lg xl:prose-2xl  focus:outline-none p-2 text-[24px] ",
			},
		},

		onUpdate: ({ editor }) => {
			setText(editor.getJSON());
		},

		extensions: [
			Document,
			Paragraph,
			Text,
			History,
			Heading.configure({ levels: [1, 2, 3] }),
			Bold,
			Placeholder.configure({ placeholder: "כתוב משהו..." }),
			CharacterCount.configure({
				limit,
			}),
			TextStyle,
			Color,
		],
	});
	if (!editor) {
		return null;
	}

	return (
		<div className="flex-1 flex flex-col overflow-auto scrollbar min-w-[447px]">
			<Menu editor={editor} />
			<div className="relative border-r border-l border-b rounded-b-lg h-full flex flex-col justify-between ">
				<EditorContent editor={editor} className="h-full" />
				<CharCounter editor={editor} limit={limit} />
			</div>
		</div>
	);
};

export default Editor;
