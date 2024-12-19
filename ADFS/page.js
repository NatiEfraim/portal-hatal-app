"use client";
import useAuth from "@app/hooks/useAuth";
import axios from "@app/lib/axios";
import Header from "@components/Header";
import Hero from "@components/Hero/Hero";
import Navigation from "@components/Navigation/Navigation";
import Loader from "@components/ui/Loader";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { DEFAULT_ERROR_MESSAGE } from "@utils/data";

export default function Home() {
	const { user, login } = useAuth();
	const [token, setToken] = useState("");
	const [errors, setErrors] = useState(null);
	useEffect(() => {
		// In case middleware doesn't work on secret
		// 	console.log("userAgent", navigator.userAgent);

		// 	const isChrome =
		// 		/Chrome/.test(navigator.userAgent) && !/Edg/.test(navigator.userAgent);
		// 	console.log("isChrome", isChrome);

		// 	const chromeVersion = navigator.userAgent.match(/Chrome\/(\d+)/)?.[1];
		// 	console.log("version", chromeVersion);
		// 	if (isChrome && chromeVersion < 91) window.location = "/unsupported.html";
		window.addEventListener("message", (event) => {
			setToken(event.data);
		});
	}, []);

	useEffect(() => {
		if (token && token.length) {
			login(setErrors, token);
		}
	}, [token, login]);

	const [loading, setLoading] = useState(true);
	const [general, setGeneral] = useState({});
	const [rahtal, setRahtal] = useState({});
	const [websites, setWebsites] = useState([]);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const [generalRes, rahtalRes, websitesRes] = await Promise.all([
					axios.get("/general"),
					axios.get("/rahtal"),
					axios.get("/websites"),
				]);

				setGeneral(generalRes?.data ?? {});
				setRahtal(rahtalRes?.data?.data ?? {});
				setWebsites(websitesRes?.data?.data ?? []);
			} catch (error) {
				toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
			} finally {
				setLoading(false);
			}
		};
		fetchData();
	}, []);

	// GENERAL
	async function getGeneral() {
		try {
			const response = await axios.get("/general");

			setGeneral(response?.data ?? {});
		} catch (error) {
			toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		}
	}
	async function updateGeneral(data) {
		try {
			setLoading(true);
			const response = await axios.put("/general", data);
			await getGeneral();

			toast.success(response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		} catch (error) {
			toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		} finally {
			setLoading(false);
		}
	}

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

			toast.success(response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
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
			if (addedFormData instanceof FormData) {
				const addRes = await axios.post("/websites", addedFormData);
				toast.success(addRes?.data?.message || DEFAULT_ERROR_MESSAGE, {
					toastId: "UpdatedWebsites",
				});
			}
			if (editedFormData instanceof FormData) {
				const editRes = await axios.post("/websites/update", editedFormData);
				toast.success(editRes?.data?.message || DEFAULT_ERROR_MESSAGE, {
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
			{loading && <Loader errors={errors} />}
			<div
				id="page"
				className="w-full h-full  flex flex-col justify-between overflow-y-auto scroll-smooth overscroll-contain"
			>
				<div className="w-full flex-auto">
					<div className="flex flex-col w-full min-h-screen background  z-0 ">
						<Header
							title="/assets/images/header-title-white.svg"
							icons="/assets/icons/header-icons-transparent.svg"
							color="text-white border-white"
						/>

						<section className="w-full pb-10">
							<Hero
								user={user}
								general={general}
								rahtal={rahtal}
								websites={websites}
								updateGeneral={updateGeneral}
								updateRahtal={updateRahtal}
								updateWebsites={updateWebsites}
								setLoading={setLoading}
							/>
						</section>
					</div>

					<section className="w-full h-fit pt-24 ">
						<Navigation websites={websites} />
					</section>
				</div>
				<footer
					id="footer"
					className="w-full py-2  bg-dark text-white text-base flex justify-center items-center  z-10"
				>
					פותח ע״י מסגרת אמ״ת
				</footer>
			</div>
			{
				<iframe
					src={`${process.env.NEXT_PUBLIC_ADFS_URL}/api/token`}
					className="absolute h-0 w-0 border-none invisible"
				></iframe>
			}
		</>
	);
}
