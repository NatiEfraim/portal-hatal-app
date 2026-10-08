import Close from "@components/ui/Close";
import FocusTrap from "@components/ui/FocusTrap";
import SettingsActions from "@components/ui/SettingsActions";

export default function ConfirmPopup({
	primaryAction,
	closePopup,
	selectedSection,
}) {
	return (
		<FocusTrap className="w-full h-full fixed inset-0 flex justify-center items-center bg-[#0F172A66] backdrop-blur-sm z-50">
			<div className="relative bg-white w-fit max-w-[640px] h-fit max-h-full overflow-y-auto rounded-3xl shadow-popup flex py-8 ~px-4/8 border border-line">
				<Close action={closePopup} />
				<div className="w-full h-full flex flex-col justify-between gap-6 ">
					<div className="flex flex-col gap-10 text-black ">
						<h1 className="text-ml font-semibold truncate pl-10">
							השינויים לא נשמרו!
						</h1>

						<p className="text-base text-lightGray leading-relaxed">
							השינויים בעמוד{" "}
							<strong className="text-blue ">{selectedSection?.title}</strong>{" "}
							לא נשמרו, האם ברצונך להמשיך בכל זאת?{" "}
						</p>
					</div>
					<div className="w-full flex items-center justify-end">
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
