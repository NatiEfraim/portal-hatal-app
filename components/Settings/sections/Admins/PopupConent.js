import InlineInput from "@components/ui/InlineInput";
import { getADFSUser, initialADFSUserData } from "@utils/data";
import { useDebounce } from "@utils/hooks";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function PopupConent({
	data,
	setData,

	checkAlreadyExists,
}) {
	const [personalNumber, setPersonalNumber] = useState("");

	const debounchedPersonalNumber = useDebounce(personalNumber, 300);
	useEffect(() => {
		console.log("debounchedPersonalNumber: ", debounchedPersonalNumber);

		if (debounchedPersonalNumber.length >= 7) {
			const alreadyExists = checkAlreadyExists(debounchedPersonalNumber);
			console.log("alreadyExists: ", alreadyExists);

			if (alreadyExists) {
				toast.error("המשתמש הינו מנהל מערכת");
				return;
			}

			const getUser = async () => {
				const user = await getADFSUser(debounchedPersonalNumber);
				setData(user?.data?.data ?? initialADFSUserData);
			};
			getUser();
		} else {
			setData(initialADFSUserData);
		}
		// Only keeping debounchedPersonalNumber as dependency to avoid infinite re-rendering.
	}, [debounchedPersonalNumber]);
	function handleChange(e) {
		const { value } = e.target;
		const maxLength = value.startsWith("9") ? 8 : 7;
		const numericValue = value.replace(/[^0-9]/g, "");
		if (numericValue.length <= maxLength) {
			setPersonalNumber(numericValue);
		}
	}
	return (
		<div className="flex gap-10 ">
			<InlineInput
				label="מספר אישי"
				nameId="personal_number"
				value={personalNumber}
				handleChange={handleChange}
				containerStyles="bg-[#F0F6FE] focus-within:bg-white  focus-within:border-blue "
				labelStyles="text-[#2884F4]  text-opacity-50"
				inputStyles=""
			/>
			<InlineInput
				tabIndex={-1}
				label="שם מלא"
				nameId="full_name"
				containerStyles="bg-[#F0F6FE]"
				value={data?.full_name}
				readOnly={true}
				labelStyles="text-[#2884F4]  text-opacity-50"
				inputStyles=""
			/>
		</div>
	);
}
