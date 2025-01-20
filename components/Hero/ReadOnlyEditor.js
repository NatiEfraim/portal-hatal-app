"use client";
import "@styles/tiptap.css";
import { useEditor, EditorContent } from "@tiptap/react";
import Text from "@tiptap/extension-text";
import Paragraph from "@tiptap/extension-paragraph";
import Document from "@tiptap/extension-document";
import Bold from "@tiptap/extension-bold";
import { Color } from "@tiptap/extension-color";
import TextStyle from "@tiptap/extension-text-style";
import History from "@tiptap/extension-history";
import FontFamily from "@tiptap/extension-font-family";
import TextDirection from "tiptap-text-direction";
import { FontSize } from "@components/Settings/sections/General/FontSize";
import "@styles/tiptap.css";
import { initialGeneralData } from "@utils/data";
const ReadOnlyEditor = ({ content = initialGeneralData }) => {
	console.log("content", content);

	const editor = useEditor({
		content: content,
		editable: false,
		immediatelyRender: false,
		editorProps: {
			attributes: {
				class:
					"prose prose-sm sm:prose lg:prose-lg xl:prose-2xl  focus:outline-none p-2  text-base",
			},
		},

		extensions: [
			FontFamily,
			Document,
			Paragraph,
			Text,
			TextDirection,
			History,
			FontSize,
			Bold,
			TextStyle,
			Color,
		],
	});

	if (!editor) {
		return null;
	}

	return (
		<EditorContent
			editor={editor}
			className="editor overflow-auto overscroll-contain scrollbar pr-1"
		/>
	);
};

export default ReadOnlyEditor;
