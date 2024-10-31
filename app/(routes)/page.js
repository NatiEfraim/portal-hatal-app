"use client";
import Loader from "@components/ui/Loader";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useAuth from "@app/hooks/useAuth";

export default function Home() {
	const { user, login } = useAuth({ middleware: "guest" });
	const [errors, setErrors] = useState();
	const router = useRouter();
	useEffect(() => {
		if (user) {
			router.push("/home");
		} else {
			login(setErrors, { personal_id: "123456789" });
		}
	}, [user, login, router]);
	return (
		<div className="  w-full h-full  flex flex-col justify-between overflow-y-scroll ">
			<div className="background w-full h-[1035px]"></div>
			<Loader errors={errors} />
		</div>
	);
}
