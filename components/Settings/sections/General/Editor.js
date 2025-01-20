"use client";
import "@styles/tiptap.css";
import { useEditor, EditorContent } from "@tiptap/react";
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
import FontFamily from "@tiptap/extension-font-family";
import Menu from "./Menu";
import { FontSize } from "./FontSize";

const Editor = ({ text, setText }) => {
	const limit = 500;
	const defaultFontSize = 20;
	const editor = useEditor({
		content: text,
		immediatelyRender: false,
		autofocus: "end",
		enableContentCheck: true,
		onContentError({ editor, error }) {
			console.log("error", error.message);
		},
		editorProps: {
			attributes: {
				class:
					"prose prose-sm sm:prose lg:prose-lg xl:prose-2xl  focus:outline-none p-2  text-base",
			},
			handlePaste: (view, event) => {
				const clipboardData = event.clipboardData;
				if (!clipboardData) return false;

				const text = clipboardData.getData("text/plain");
				if (!text) return false;

				const cleanText = text.replace(
					/[^\x20-\x7E\u00A0-\u02AF\u0370-\u03FF\p{Letter}\s]/gu,
					""
				);

				const lines = cleanText
					.split(/\r?\n/)
					.filter((line) => line.trim() !== "");

				event.preventDefault();

				const { tr } = view.state;
				const { from } = view.state.selection;

				const textAttributes = {
					fontFamily: null,
					fontSize: "20px",
					color: null,
				};

				lines.forEach((line, index) => {
					const paragraphNode = view.state.schema.node(
						"paragraph",
						null,
						view.state.schema.text(line, [
							view.state.schema.marks.textStyle.create(textAttributes),
						])
					);

					if (index === 0) {
						tr.replaceRangeWith(from, from, paragraphNode);
					} else {
						tr.insert(tr.doc.content.size, paragraphNode);
					}
				});

				view.dispatch(tr);

				return true;
			},
		},

		onUpdate: ({ editor }) => {
			setText(editor.getJSON());
		},

		extensions: [
			FontFamily,
			Document,
			Paragraph,
			Text,
			History,
			FontSize.configure({
				defaultFontSize: `${defaultFontSize}px`,
			}),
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
		<div className="flex-1 flex flex-col ">
			<Menu editor={editor} />
			<div
				className="h-full relative focus-within:border-lightBlue border-r border-l border-b rounded-b-lg flex flex-col justify-between pr-1"
				onClick={() => editor.chain().focus()}
			>
				<EditorContent
					editor={editor}
					className="editor overflow-auto overscroll-contain scrollbar pr-1"
				/>
				<CharCounter editor={editor} limit={limit} />
			</div>
		</div>
	);
};

export default Editor;
