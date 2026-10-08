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
import Gapcursor from "@tiptap/extension-gapcursor";
import TextDirection from "tiptap-text-direction";
import Dropcursor from "@tiptap/extension-dropcursor";
import Menu from "./Menu";
import { FontSize } from "./FontSize";
import { toast } from "react-toastify";

const Editor = ({ text, setText }) => {
	const limit = 500;
	const defaultFontSize = "20px";

	const editor = useEditor({
		content: text,
		immediatelyRender: false,
		autofocus: "end",
		enableContentCheck: true,
		onContentError({ editor, error }) {
			console.log("error", error.message);
			editor.commands.setContent(initialGeneralData);
		},

		editorProps: {
			attributes: {
				class:
					"prose prose-sm sm:prose lg:prose-lg xl:prose-2xl  focus:outline-none p-2 text-base ",
			},
			handlePaste: (view, event, slice) => {
				const plainText = event.clipboardData.getData("text/plain");

				const currentContentLength =
					editor?.storage?.characterCount.characters();
				const { from, to } = view.state.selection;
				const selectedTextLength = to - from;
				const totalLength =
					currentContentLength - selectedTextLength + plainText.length;
				if (totalLength > limit) {
					toast.error(`התוכן המודבק חורג מהמגבלה`, {
						toastId: "limit exceeded",
					});
				}

				const { state, dispatch } = view;
				const transaction = state.tr.replaceSelectionWith(
					state.schema.text(plainText)
				);
				dispatch(transaction);
				event.preventDefault();
				return true;
			},
		},

		onUpdate: ({ editor }) => {
			// Get the JSON content
			const jsonContent = editor.getJSON();

			// Iterate and clean line breaks in text content
			const cleanContent = JSON.parse(
				JSON.stringify(jsonContent).replace(/\\r\\n/g, "\\n")
			);

			setText(cleanContent);
		},

		extensions: [
			FontFamily,
			Document,
			Paragraph,
			Text,
			TextDirection.configure({
				defaultDirection: "rtl",
			}),
			Dropcursor,
			Gapcursor,
			History,
			FontSize.configure({
				defaultFontSize: defaultFontSize,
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
			<Menu editor={editor} defaultFontSize={defaultFontSize} />
			<div
				className="h-[55vh] min-h-[360px] relative focus-within:border-lightBlue border-r border-l border-b rounded-b-lg flex flex-col justify-between pr-1"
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
