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
	content: [{ type: "paragraph" }],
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
