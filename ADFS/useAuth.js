"use client";
import useSWR from "swr";
import { useEffect, useState } from "react";
import axios from "../lib/axios";

export default function useAuth() {
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [isLoading, setIsLoading] = useState(true);
	const {
		data: user,
		error,
		mutate,
	} = useSWR(isAuthenticated ? "/user" : null, () =>
		axios.get("/user").then((res) => res.data.data)
	);
	useEffect(() => {
		if (isAuthenticated) {
			setIsLoading(!user && !error);
		} else {
			setIsLoading(false);
		}
	}, [isAuthenticated, user, error]);

	const login = async (setErrors, credentials) => {
		try {
			const loginResponse = await axios.post("/login", { token: credentials });
			const isAuthenticated = loginResponse?.personal_number ? true : false;
			setIsAuthenticated(isAuthenticated);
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
