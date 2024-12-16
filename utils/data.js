import axios from "@app/lib/axios";
import { toast } from "react-toastify";
export const DEFAULT_ERROR_MESSAGE = "אירעה שגיאה. פנה למנהל המערכת";
export const initialADFSUserData = {
	uuid: "",
	full_name: "",
	personal_number: "",
};

export const initialWebsiteData = {
	uuid: "",
	position: "",
	name: "",
	description: "",
	link: "",
	image: "",
};

export const initialEditorData = {
	content: [
		{
			type: "paragraph",
			content: [{ type: "text", text: "ייעוד החטיבה הטכנולוגית" }],
		},
		{
			type: "paragraph",
			content: [
				{
					type: "text",
					text: "להוות גוף טכנולוגי היוזם, מפתח ומאשר אמל״ח רב מימדי לכוחות היבשה בהתאם לצרכים המבצעיים ואחראי על מוכנות ואורך נשימה של משקי היבשה לשם יצירת",
				},
			],
		},
		{
			type: "paragraph",
			content: [{ type: "text", text: "עליונות טכנולוגית בשדה הקרב " }],
		},
		{
			type: "paragraph",
			content: [
				{
					type: "text",
					text: "להוות גוף טכנולוגי ורגולטור למערכות מידע, DATA SCIENCE ובינה מלאכותית באט״ל ובזרוע היבשה.",
				},
			],
		},
	],
	type: "doc",
};

export async function getADFSUser(personalNumber) {
	try {
		const response = await axios.get(`/users/${personalNumber}`);
		return response;
	} catch (error) {
		toast.error(error?.response?.data);
	}
}
