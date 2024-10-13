import Admins from "@components/Settings/sections/Admins";
import General from "@components/Settings/sections/General";
import Websites from "@components/Settings/sections/Websites";
import { Link, SlidersHorizontal, UsersRound } from "lucide-react";

export const settingSections = [
	{
		id: 1,
		title: "כללי",
		icon: <SlidersHorizontal className="w-6 h-6" />,
		page: General,
		primaryAction: "",
		secondaryAction: "",
	},
	{
		id: 2,
		title: "מנהלי מערכת",
		icon: <UsersRound className="w-6 h-6" />,
		page: Admins,
		primaryAction: "",
		secondaryAction: "",
	},
	{
		id: 3,
		title: "ניהול קישורים",
		icon: <Link className="w-6 h-6" />,
		page: Websites,
		primaryAction: "",
		secondaryAction: "",
	},
];
