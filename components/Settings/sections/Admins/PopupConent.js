import Input from "@components/ui/Input";
import { getADFSUser, initialADFSUserData } from "@utils/data";
import { useDebounce } from "@utils/hooks";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";

export default function PopupConent({ data, setData, checkAlreadyExists }) {
	const [personalNumber, setPersonalNumber] = useState("");

	const debounchedPersonalNumber = useDebounce(personalNumber, 300);
	useEffect(() => {
		if (debounchedPersonalNumber.length >= 7) {
			const alreadyExists = checkAlreadyExists(debounchedPersonalNumber);
			if (alreadyExists) {
				toast.error("המשתמש הינו מנהל מערכת");
				return;
			}

			const getUser = async () => {
				const user = await getADFSUser(debounchedPersonalNumber);
				console.log("userADFS", user);
				// TODO: verify what backend returns for user
				const newUser = user?.data?.data
					? { ...user?.data?.data, uuid: uuidv4() }
					: initialADFSUserData;
				console.log("newUser", newUser);
				setData(newUser);
			};
			getUser();
		} else {
			setData(initialADFSUserData);
		}
	}, [debounchedPersonalNumber, setData, checkAlreadyExists]);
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
					שם מלא
				</label>
				<Input
					id="full_name"
					name="full_name"
					placeholder="---"
					tabIndex={data?.full_name ? 0 : -1}
					readOnly={true}
					className="placeholder:text-blue text-m"
					value={data?.full_name}
				/>
			</div>
		</div>
	);
}
