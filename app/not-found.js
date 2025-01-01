"use client";
import Header from "@components/Header";
import Image from "next/image";
import Link from "next/link";

export default function notFound() {
	return (
		<div className="flex h-full flex-col items-center justify-center">
			{/* TODO: double check that it's okay to remove header */}
			{/* <Header
				title="/assets/images/header-title-black.svg"
				icons={[]}
				description={""}
				color="text-black border-black"
			/> */}
			<div className="w-full h-full flex flex-col gap-10 justify-evenly items-center ">
				<div className="flex flex-col gap-10 items-center justify-center w-full">
					<Image
						src={"/assets/images/notFound.svg"}
						width={677}
						height={450}
						alt="notFound image"
						className="w-auto h-auto "
						priority
						draggable={false}
					/>
					<span className="text-slg opacity-60 ">העמוד לא קיים</span>
				</div>
				<div>
					<Link
						className=" flex w-full items-center justify-center text-center   whitespace-nowrap bg-blue text-white py-2 px-4 text-m font-medium rounded-lg"
						href="/"
					>
						חזור לדף הבית
					</Link>
				</div>
			</div>
		</div>
	);
}
