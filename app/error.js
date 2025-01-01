"use client";

import Header from "@components/Header";
import Button from "@components/ui/Button";
import { RefreshCw } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { toast } from "react-toastify";

export default function Error({ error, reset }) {
	useEffect(() => {
		if (!toast.isActive("errorToast")) {
			toast.error(error?.response?.message ?? "אירעה שגיאה. פנה למנהל המערכת", {
				toastId: "errorToast",
			});
		}
	}, [error]);

	return (
		<div className="w-full h-full flex flex-col SL__XL-clamp mb-2 justify-between items-center ">
			{/* TODO: double check that it's okay to remove header */}
			{/* <Header
				title="/assets/images/header-title-black.svg"
				
				icons={[]}
				description={""}
				color="text-black border-black"
			/> */}
			<div className="flex-auto w-full flex flex-col gap-3 justify-evenly items-center text-center">
				<div className="flex flex-col gap-10">
					<Image
						src={"/assets/images/error.svg"}
						width={610}
						height={450}
						alt="error image"
						className="w-auto h-auto"
						draggable={false}
					/>
					<h2 className="text-m">
						אירעה שגיאה, לחץ על הכפתור כדי לרענן את הדף
					</h2>
				</div>
				<Button
					className="bg-blue  text-white gap-2 font-medium  text-m px-5 py-2 whitespace-nowrap"
					onClick={() => reset()}
				>
					<RefreshCw className="w-6 h-6" />
					רענן
				</Button>
			</div>
		</div>
	);
}
