import Image from "next/image";
import Admin from "./Admin";
import Link from "next/link";
import ImageWithFallback from "@components/ui/ImageWithFallback";

export default function Hero({
	user,
	admins,
	websites,
	rahtal,
	getRahtal,
	updateRahtal,
	updateAdmins,
	getAdmins,
	getWebsites,
}) {
	return (
		<div className="w-full h-full flex flex-col text-white pt-6 hero__gap-clamp  screenS:gap-14 ">
			<Admin
				user={user}
				admins={admins}
				websites={websites}
				rahtal={rahtal}
				getRahtal={getRahtal}
				updateRahtal={updateRahtal}
				updateAdmins={updateAdmins}
				getAdmins={getAdmins}
				getWebsites={getWebsites}
			/>
			<div className="hero__sides-clamp  flex justify-between  h-full screenFold:h-auto ">
				<div className="flex flex-col screenFold:justify-between gap-10 screenFold:gap-5 screenFold:w-[63%]">
					<div className="flex flex-col gap-5">
						<div>
							<h1 className=" lg__2xl-clamp font-bold whitespace-normal screenFold:whitespace-nowrap  ">
								ייעוד החטיבה הטכנולוגית
							</h1>

							<p className=" base__m-clamp text-shadow ">
								להוות גוף טכנולוגי היוזם, מפתח ומאשר אמל״ח רב מימדי לכוחות היבשה
								בהתאם לצרכים המבצעיים ואחראי על מוכנות ואורך נשימה של משקי היבשה
								לשם יצירת
							</p>
						</div>
						<div>
							<h2 className="text-lightBlue ml__lg-clamp font-semibold whitespace-normal screenFold:whitespace-nowrap">
								עליונות טכנולוגית בשדה הקרב
							</h2>
							<p className="base__m-clamp text-shadow">
								להוות גוף טכנולוגי ורגולטור למערכות מידע, DATA SCIENCE ובינה
								מלאכותית באט״ל ובזרוע היבשה.
							</p>
						</div>
					</div>
					<div className=" flex justify-start items-center ">
						<Link
							href="#navigation"
							className="flex items-center justify-center text-center font-main  rounded-lg  disabled:opacity-30 disabled:cursor-not-allowed  cursor-pointer focus-visible:outline-lightBlue outline-offset-1  outline-none bg-blue font-medium base__m-clamp screenXS:py-3 screenXS:px-6 px-4 py-2 gap-2 hover:brightness-90 transition duration-500 ease "
						>
							אתרים וקישורים שימושיים
							<Image
								alt="arrow icon"
								width={24}
								height={24}
								src="/assets/icons/buttons/arrow-link.svg"
								className="h-6 w-6"
							/>
						</Link>
					</div>
				</div>
				<div className="hidden   items-center justify-center gap-6 shrink-0 screenFold:flex screenFold:flex-col ">
					<ImageWithFallback
						alt="rahtal hero image"
						width={400}
						height={477}
						draggable={false}
						src={rahtal?.image || ""}
						fallBack={"/assets/images/placeholders/hero-placeholder.png"}
						className="hero__image-clamp  shrink-0 shadow-hero rounded-lg "
					/>

					<div className="w-full h-fit flex flex-col text-center items-center justify-center  ">
						<h3 className="text-ml font-semibold text-shadow max-w-[24ch] break-words text-center  ">
							{rahtal?.full_name}
						</h3>
						<span className="text-base text-shadow">ראש החט״ל</span>
					</div>
				</div>
			</div>
		</div>
	);
}
