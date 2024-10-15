"use client";
import useSWR from "swr";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "../lib/axios";

export default function useAuth({ middleware } = {}) {
	const [isLoading, setIsLoading] = useState(true);
	const router = useRouter();

	const {
		data: user,
		error,
		mutate,
	} = useSWR("/user", () => axios.get("/user").then((res) => res.data));

	useEffect(() => {
		if (user || error) {
			setIsLoading(false);
		}
		if (middleware === "auth" && !user && error) {
			return;
		}
	}, [user, error, middleware, router]);

	const login = async (setErrors, credentials) => {
		try {
			await axios.post("/login", credentials);
			mutate();
		} catch (error) {
			if (error?.code === "ERR_NETWORK") {
				setErrors("שגיאת רשת: לא ניתן להתחבר לשרת.");
			} else {
				setErrors(error.response.data);
			}
		}
	};
	return {
		user,
		login,
		isLoading,
	};
}
