"use client";
import useAuth from "@app/hooks/useAuth";
import axios from "@app/lib/axios";
import Header from "@components/Header";
import Hero from "@components/Hero/Hero";
import Navigation from "@components/Navigation/Navigation";
import Loader from "@components/ui/Loader";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
const DEFAULT_ERROR_MESSAGE = "אירעה שגיאה. פנה למנהל המערכת";
export default function HomePage() {
	const { user } = useAuth({ middleware: "auth" });

	const [loading, setLoading] = useState(true);
	const [rahtal, setRahtal] = useState({});
	const [admins, setAdmins] = useState([]);
	const [websites, setWebsites] = useState([]);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const [rahtalRes, adminsRes, websitesRes] = await Promise.all([
					axios.get("/rahtal"),
					axios.get("/users/admins"),
					axios.get("/websites"),
				]);

				setRahtal(rahtalRes?.data?.data ?? {});
				setAdmins(adminsRes?.data?.data ?? []);
				setWebsites(websitesRes?.data?.data ?? []);
			} catch (error) {
				toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
			} finally {
				setLoading(false);
			}
		};
		if (user) fetchData();
	}, [user]);
	// RAHTAL
	async function getRahtal() {
		try {
			const response = await axios.get("/rahtal");
			setRahtal(response?.data?.data ?? {});
		} catch (error) {
			toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		}
	}
	async function updateRahtal(changedData, uuid) {
		const formData = new FormData();
		for (const key in changedData) {
			formData.append(key, changedData[key]);
		}

		try {
			setLoading(true);
			const response = await axios.post(`/rahtal/${uuid}`, formData);
			await getRahtal();
			console.log("respone", response);

			toast.success(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		} catch (error) {
			toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		} finally {
			setLoading(false);
		}
	}

	// ADMINS
	async function getAdmins() {
		try {
			const response = await axios.get("/users/admins");
			setAdmins(response?.data?.data ?? []);
		} catch (error) {
			toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		}
	}

	async function updateAdmins(deletedAdmins, addedAdmins) {
		console.log("Deleted Admins: ", deletedAdmins);
		console.log("Added Admins: ", addedAdmins);

		setLoading(true);
		try {
			if (deletedAdmins?.length) {
				const deleteRes = await axios.delete("/users/admins", {
					data: deletedAdmins,
				});
				toast.success(deleteRes?.data?.message || DEFAULT_ERROR_MESSAGE, {
					toastId: "UpdatedAdmins",
				});
			}

			if (addedAdmins?.length) {
				const addRes = await axios.post("/users/admins", addedAdmins);
				toast.success(addRes?.data?.message || DEFAULT_ERROR_MESSAGE, {
					toastId: "UpdatedAdmins",
				});
			}

			await getAdmins();
		} catch (error) {
			toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		} finally {
			setLoading(false);
		}
	}

	// WEBSITES
	async function getWebsites() {
		try {
			const response = await axios.get("/websites");
			setWebsites(response?.data?.data ?? []);
		} catch (error) {
			toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		}
	}
	async function updateWebsites(
		deletedWebsites,
		addedWebsites,
		editedWebsites
	) {
		console.log("Deleted Websites: ", deletedWebsites);
		console.log("Added Websites: ", addedWebsites);
		console.log("Edited Websites: ", editedWebsites);
		const editedFormData = editedWebsites.length ? new FormData() : [];
		editedWebsites?.forEach((item, index) => {
			Object.keys(item).forEach((key) =>
				editedFormData.append(`${index}[${key}]`, item[key])
			);
		});

		const addedFormData = addedWebsites.length ? new FormData() : [];
		addedWebsites?.forEach((item, index) => {
			Object.keys(item).forEach((key) =>
				addedFormData.append(`${index}[${key}]`, item[key])
			);
		});
		setLoading(true);
		try {
			if (deletedWebsites.length) {
				const deleteRes = await axios.delete("/websites", {
					data: deletedWebsites,
				});
				toast.success(deleteRes?.data?.message || DEFAULT_ERROR_MESSAGE, {
					toastId: "UpdatedWebsites",
				});
			}
			if (editedFormData instanceof FormData) {
				const editRes = await axios.post("/websites/update", editedFormData);
				toast.success(editRes?.data?.message || DEFAULT_ERROR_MESSAGE, {
					toastId: "UpdatedWebsites",
				});
			}

			if (addedFormData instanceof FormData) {
				const addRes = await axios.post("/websites", addedFormData);
				toast.success(addRes?.data?.message || DEFAULT_ERROR_MESSAGE, {
					toastId: "UpdatedWebsites",
				});
			}

			await getWebsites();
		} catch (error) {
			toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		} finally {
			setLoading(false);
		}
	}

	return (
		<>
			{loading && <Loader />}
			<div
				id="page"
				className="w-full h-full  flex flex-col justify-between overflow-y-auto"
			>
				<div className="w-full flex-auto">
					<div className="flex flex-col w-full h-[1035px] background  z-0 ">
						<header className="">
							<Header
								title="/assets/images/header-title-white.svg"
								icons="/assets/icons/header-icons-transparent.svg"
								color="text-white border-white"
							/>
						</header>

						<section className="w-full flex-1">
							<Hero
								user={user?.data}
								rahtal={rahtal}
								admins={admins}
								websites={websites}
								updateRahtal={updateRahtal}
								updateAdmins={updateAdmins}
								updateWebsites={updateWebsites}
							/>
						</section>
					</div>

					<section
						className="w-full h-fit"
						id="navigation"
					>
						<Navigation websites={websites} />
					</section>
				</div>
				<footer
					id="footer"
					className="w-full py-7  bg-dark text-white text-base flex justify-center items-center  z-10"
				>
					פותח ע״י מסגרת אמ״ת
				</footer>
			</div>
		</>
	);
}
