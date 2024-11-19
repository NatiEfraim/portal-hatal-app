"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useAuth from "@/app/hooks/useAuth";

import Loader from "@components/ui/Loader";
export default function Login() {
	const { user, login } = useAuth({ middleware: "guest" });
	const [errors, setErrors] = useState(null);
	const router = useRouter();
	const [token, setToken] = useState("");

	useEffect(() => {
		window.addEventListener("message", (event) => {
			setToken(event.data);
		});
	}, []);

	useEffect(() => {
		if (user) {
			router.push("/home");
		} else {
			if (token && token.length) {
				login(setErrors, token);
			}
		}
	}, [user, token, login]);

	return (
		<>
			<div className="  w-full h-full  flex flex-col justify-between overflow-y-scroll ">
				<div className="background w-full h-[1035px]"></div>
				<Loader errors={errors} />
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
