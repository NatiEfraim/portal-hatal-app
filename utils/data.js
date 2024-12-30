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

export const initialHeaderData = {
	description: "עליונות טכנולוגית - Portal Hatal",
	images: [
		{
			image: "hatal-inside.svg",
			position: 1,
			uuid: "e04db92d-8f6e-44fc-be68-b8468d79862g",
		},
		{
			image: "hatal.svg",
			position: 2,
			uuid: "e04db92d-8f6e-44fc-be68-b8468d79855f",
		},
		{
			image: "atal.svg",
			position: 3,
			uuid: "e04db92d-8f6e-44fc-be68-b8468d79815b",
		},
		// {
		// 	image: "zroa.svg",
		// 	position: 4,
		// 	uuid: "e04db92d-8f6e-44fc-be68-b8468d79816j",
		// },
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
