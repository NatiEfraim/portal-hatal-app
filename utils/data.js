import { Link, SlidersHorizontal, UsersRound } from "lucide-react";

export const settingSections = [
	{
		id: 1,
		title: "כללי",
		icon: <SlidersHorizontal className="w-6 h-6" />,
		page: "general",
	},
	{
		id: 2,
		title: "מנהלי מערכת",
		icon: <UsersRound className="w-6 h-6" />,
		page: "admins",
	},
	{
		id: 3,
		title: "ניהול קישורים",
		icon: <Link className="w-6 h-6" />,
		page: "links",
	},
];
