import InlineInput from "@components/ui/InlineInput";

export default function PopupConent({ data, setData }) {
	function handleChange(e) {
		const { name, value } = e.target;

		const maxLength = value.startsWith("9") ? 8 : 7;

		if (value.length <= maxLength) {
			setData((prevData) => ({ ...prevData, [name]: value }));
		}
	}
	// TODO: implement debounce
	const debouncedOnChange = debounce(handleChange, 1000);
	async function getADFSUser(personalNumber) {
		try {
			// const response = await axios.get(`/adfs/user?personalNumber=${personalNumber}`);
			// setData(
			// 	(prevData) =>
			// 		({ ...prevData, full_name: response?.data?.full_name } ?? {
			// 			personal_number: "",
			// 			full_name: "",
			// 		})
			// );
		} catch (error) {
			console.error("Error fetching ADFS user data:", error);
		}
	}
	return (
		<div className="flex gap-10 ">
			<InlineInput
				label="מספר אישי"
				nameId="personal_number"
				max={8}
				value={data?.personal_number}
				handleChange={debouncedOnChange}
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
