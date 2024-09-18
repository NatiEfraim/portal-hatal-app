"use client";
import React from "react";
import AdminButtons from "./AdminButtons";

export default function Admin() {
	const isAdmin = false;
	return (
		<div className="w-full h-[47px] max-h-[47px]  pl-6">
			{isAdmin && <AdminButtons />}
		</div>
	);
}
