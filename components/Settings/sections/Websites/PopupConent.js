import Delete from "@components/ui/Delete";
import ImageWithFallback from "@components/ui/ImageWithFallback";
import InlineInput from "@components/ui/InlineInput";
import Upload from "@components/ui/Upload";

export default function PopupConent() {
  return (
    <div className="flex px-10  gap-3">
      <div className=" flex flex-col gap-2">
        <ImageWithFallback
          alt="rahtal settings image"
          width={200}
          height={160}
          draggable={false}
          src={""}
          fallBack={"/assets/images/placeholders/general-placeholder.png"}
          className="w-[200px] h-[160px] !shrink-0 rounded-lg  "
        />

        <div className="flex  justify-around">
          <Upload
            buttonClassName="!p-3 !rounded-full w-fit bg-[#F0F6FE] "
            iconClassName="w-6 h-6 text-blue"
          />
          <Delete
            buttonClassName="!p-3 !rounded-full w-fit bg-lightRed "
            iconClassName="w-6 h-6 text-red "
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <InlineInput
          label={"שם מערכת"}
          nameId="website_name"
          containerStyles="bg-[#F0F6FE]"
          readOnly={false}
          labelStyles="text-[#2884F4]  text-opacity-50"
          inputStyles=""
        />
        <InlineInput
          label={"הסבר קצר"}
          containerStyles="bg-[#F0F6FE]"
          readOnly={false}
          labelStyles="text-[#2884F4]  text-opacity-50"
          inputStyles=""
        />
        <InlineInput
          label={"קישור למערכת"}
          containerStyles="bg-[#F0F6FE]"
          readOnly={false}
          labelStyles="text-[#2884F4]  text-opacity-50"
          inputStyles=""
        />
      </div>
    </div>
  );
}
