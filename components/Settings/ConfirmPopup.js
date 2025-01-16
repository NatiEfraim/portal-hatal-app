import Close from "@components/ui/Close";
import FocusTrap from "@components/ui/FocusTrap";
import SettingsActions from "@components/ui/SettingsActions";

export default function ConfirmPopup({
	primaryAction,
	closePopup,
	selectedSection,
}) {
	return (
		<FocusTrap className="w-full h-full fixed  inset-0  flex justify-center  items-center bg-[#00000040] backdrop-blur-sm   z-50   ">
			<div className="relative bg-white w-fit  h-fit max-h-full  overflow-y-auto  rounded-2xl shadow-popup flex  py-8 ~px-4/8">
				<Close action={closePopup} />
				<div className="w-full h-full flex flex-col justify-between gap-6 ">
					<div className="flex flex-col gap-10 text-black ">
						<h1 className="text-lg font-semibold truncate">
							השינויים לא נשמרו!
						</h1>

						<p className="text-m">
							השינויים בעמוד{" "}
							<strong className="text-blue ">{selectedSection?.title}</strong>{" "}
							לא נשמרו, האם ברצונך להמשיך בכל זאת?{" "}
						</p>
					</div>
					<div className="w-full flex items-center justify-start">
						<SettingsActions
							isDisabled={false}
							primaryText="המשך"
							secondaryText="ביטול"
							primaryAction={primaryAction}
							secondaryAction={closePopup}
							className="bg-red"
						/>
					</div>
				</div>
			</div>
		</FocusTrap>
	);
}
