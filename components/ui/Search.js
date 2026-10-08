"use client";
import clsx from "clsx";
import { SearchIcon } from "lucide-react";
import React from "react";

export default function Search({ id, query, setQuery }) {
	return (
		<div className=" group flex flex-1   items-center relative search-clamp    ">
			<input
				id={id}
				className="w-full h-full text-base text-dark placeholder:text-[#94A3B8] bg-white py-2.5 pr-4 pl-11 border border-line rounded-xl group outline-none shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition focus-visible:border-blue focus-visible:ring-4 focus-visible:ring-[#2563EB1F]"
				placeholder="חיפוש"
				onChange={(e) => setQuery(e?.target?.value)}
				value={query}
			/>
			<label
				htmlFor={id}
				className="absolute left-3 z-10 "
			>
				<SearchIcon
					width={20}
					height={20}
					className="align-middle z-0 group-focus-within:text-blue text-[#94A3B8] transition-colors"
				/>
			</label>
		</div>
	);
}
