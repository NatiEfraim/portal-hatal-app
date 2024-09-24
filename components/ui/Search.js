"use client";
import { SearchIcon } from "lucide-react";
import React from "react";

export default function Search({ query, setQuery }) {
	console.log("query", query);

	return (
		<div className=" group flex flex-1   items-center relative search-clamp  scree   ">
			<input
				id="search"
				className="w-full h-full placeholder:text-[#ADADAD] bg-[#B2B2B21C] bg-opacity-10 py-2 pr-5 pl-10  border border-[#EBEBEB] border-opacity-50 rounded-lg group focus-within:outline-lightBlue outline-none "
				placeholder="חיפוש"
				onChange={(event) => {
					const filteredValue = event?.target?.value.replace(
						/[^a-zA-Z0-9" ]/g,
						""
					);
					setQuery(filteredValue);
				}}
				value={query}
			/>
			<label
				htmlFor={"search"}
				className="absolute left-3 z-10 "
			>
				<SearchIcon
					width={24}
					height={24}
					className="align-middle z-0    group-focus-within:opacity-100 opacity-30 text-dark"
				/>
			</label>
		</div>
	);
}
