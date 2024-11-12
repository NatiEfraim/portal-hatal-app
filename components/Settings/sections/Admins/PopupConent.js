import InlineInput from "@components/ui/InlineInput";
import useDebounce from "@components/ui/useDebounce";

const DebouncedPersonalNumber = ({ data, setData }) => {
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
			console.log("sending to server...", personalNumber);
		} catch (error) {
			console.error("Error fetching ADFS user data:", error);
		}
	}
	const onChange = async () => {
		if (
			data?.personal_number?.length === 7 ||
			data?.personal_number?.length === 8
		) {
			const response = await getADFSUser(data?.personal_number);
		}
	};
	const debouncedOnChange = useDebounce(onChange, 500);

	function handleChange(e) {
		const { name, value } = e.target;
		const maxLength = value.startsWith("9") ? 8 : 7;

		if (value.length <= maxLength) {
			setData((prevData) => ({ ...prevData, [name]: value }));
			debouncedOnChange();
		}
	}
	return (
		<InlineInput
			label="מספר אישי"
			nameId="personal_number"
			value={data?.personal_number}
			handleChange={handleChange}
			containerStyles="bg-[#F0F6FE] focus-within:bg-white  focus-within:border-blue "
			labelStyles="text-[#2884F4]  text-opacity-50"
			inputStyles=""
		/>
	);
};
export default function PopupConent({ data, setData }) {
	return (
		<div className="flex gap-10 ">
			<DebouncedPersonalNumber
				data={data}
				setData={setData}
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
