import Admins from "../Admins/Admins";

/* Users with the archive_viewer role: same list, search, add and remove flow as the admins section */
export default function ArchiveViewers(props) {
	return (
		<div className="flex-1 flex flex-col gap-6">
			<p className="text-base text-lightGray -mt-3">
				משתמשים ברשימה זו הם משתמשים רגילים שיכולים לצפות גם בארכיון המשימות. אין להם גישה לשאר מסכי הניהול.
			</p>
			<Admins
				{...props}
				labels={{
					add: "הוספת משתמש לארכיון המשימות",
					empty: "לא הוגדרו משתמשים עם גישה לארכיון המשימות",
					exists: "למשתמש כבר יש גישה לארכיון המשימות",
				}}
			/>
		</div>
	);
}
