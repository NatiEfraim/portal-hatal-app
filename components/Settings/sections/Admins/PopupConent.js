import Input from "@components/ui/Input";
import { getADFSUser, initialADFSUserData } from "@utils/data";
import { useDebounce } from "@utils/hooks";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function PopupConent({ data, setData, checkAlreadyExists }) {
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
		<div className="flex flex-col settingsMenuShort:flex-row gap-2 ">
			<div className="w-full">
				<label
					htmlFor="personal_number"
					className="text-blue text-m whitespace-nowrap"
				>
					מספר אישי
				</label>
				<Input
					label="מספר אישי"
					id="personal_number"
					name="personal_number"
					placeholder="---"
					className="placeholder:text-blue text-m "
					value={personalNumber}
					handleChange={handleChange}
				/>
			</div>
			<div className="w-full">
				<label
					htmlFor="full_name"
					className="text-blue text-m whitespace-nowrap"
				>
					מספר אישי
				</label>
				<Input
					label="שם מלא"
					id="full_name"
					name="full_name"
					tabIndex={data?.full_name ? 0 : -1}
					readOnly={true}
					placeholder="---"
					className="placeholder:text-blue text-m"
					value={data?.full_name}
				/>
			</div>
		</div>
	);
}
