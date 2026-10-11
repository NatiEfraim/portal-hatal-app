"use client";
import "@styles/tiptap.css";
import { useEditor, EditorContent } from "@tiptap/react";
import Text from "@tiptap/extension-text";
import Paragraph from "@tiptap/extension-paragraph";
import Document from "@tiptap/extension-document";
import Bold from "@tiptap/extension-bold";
import { Color, FontFamily, TextStyle } from "@tiptap/extension-text-style";
import { UndoRedo } from "@tiptap/extensions";
import TextDirection from "tiptap-text-direction";
import { FontSize } from "@components/Settings/sections/General/FontSize";
import "@styles/tiptap.css";
import { initialGeneralData } from "@utils/data";
const ReadOnlyEditor = ({ content = initialGeneralData }) => {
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
			UndoRedo,
			FontSize,
			Bold,
			TextStyle,
			Color,
		],
	});

	if (!editor) {
		return null;
	}

	return <EditorContent editor={editor} />;
};

export default ReadOnlyEditor;
