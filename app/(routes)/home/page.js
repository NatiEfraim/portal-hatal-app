"use client";
import useAuth from "@app/hooks/useAuth";
import axios from "@app/lib/axios";
import Header from "@components/Header";
import Hero from "@components/Hero/Hero";
import Navigation from "@components/Navigation/Navigation";
import Loader from "@components/ui/Loader";

// import {
// 	admins as adminsData,
// 	websites as websitesData,
// 	rahtal as rahtalData,
// } from "@utils/data";
import { useEffect, useState } from "react";

export default function HomePage() {
	const { user, isLoading } = useAuth({ middleware: "auth" });
	const isAdmin = user?.data?.role?.name === "admin";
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
				console.error("Error fetching data:", error);
			} finally {
				setLoading(false);
			}
		};

		if (!isLoading) {
			fetchData();
		}
	}, [isLoading]);
	async function getRahtal() {
		try {
			const response = await axios.get("/rahtal");
			setRahtal(response?.data?.data ?? {});
		} catch (error) {
			console.error("Error fetching Rahtal data:", error);
		}
	}

	async function getAdmins() {
		try {
			const response = await axios.get("/users/admins");
			setAdmins(response?.data?.data ?? []);
		} catch (error) {
			console.error("Error fetching Admins data:", error);
		}
	}

	async function getWebsites() {
		try {
			const response = await axios.get("/websites");
			setWebsites(response?.data?.data ?? []);
		} catch (error) {
			console.error("Error fetching Websites data:", error);
		}
	}
	if (loading) return <Loader />;
	return (
		<div className="w-full h-full  flex flex-col justify-between overflow-y-scroll ">
			<div className="w-full flex-auto">
				<div className="flex flex-col w-full h-[1035px] background z-0 ">
					<header className="">
						<Header
							title="/assets/images/header-title-white.svg"
							icons="/assets/icons/header-icons-transparent.svg"
							color="text-white border-white"
						/>
					</header>

					<section className="w-full flex-1">
						<Hero
							isAdmin={isAdmin}
							admins={admins}
							websites={websites}
							rahtal={rahtal}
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
	);
}
