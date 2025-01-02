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
export const initialGeneralData = {
	content: [
		{
			type: "heading",
			attrs: { level: 1 },
			content: [
				{
					type: "text",
					text: "ייעוד החטיבה הטכנולוגית",
					marks: [{ type: "bold" }],
				},
			],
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
			type: "heading",
			attrs: { level: 2 },
			content: [
				{
					type: "text",
					text: "עליונות טכנולוגית בשדה הקרב ",
					marks: [
						{ type: "textStyle", attrs: { color: "#71B1FF" } },
						{ type: "bold" },
					],
				},
			],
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
export const initialHeaderData = {
	description: "עליונות טכנולוגית - Portal Hatal",
	icons: [
		{
			image: "/assets/icons/header/hatal-inside.svg",
			position: 1,
			id: "e04db92d-8f6e-44fc-be68-b8468d79862g",
		},
		{
			image: "/assets/icons/header/hatal.svg",
			position: 2,
			id: "e04db92d-8f6e-44fc-be68-b8468d79855f",
		},
		{
			image: "/assets/icons/header/atal.svg",
			position: 3,
			id: "e04db92d-8f6e-44fc-be68-b8468d79815b",
		},
		{
			image: "/assets/icons/header/zroa.svg",
			position: 4,
			id: "e04db92d-8f6e-44fc-be68-b8468d79816j",
		},
	],
};

export async function getADFSUser(personalNumber) {
	try {
		const response = await axios.get(`/users/${personalNumber}`);
		return response;
	} catch (error) {
		toast.error(error?.response?.data);
	}
}
