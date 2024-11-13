import React from "react";
import Delete from "@components/ui/Delete";
import ImageWithFallback from "@components/ui/ImageWithFallback";
import Upload from "@components/ui/Upload";
export default function WebsiteAddImage({ setData }) {
  return (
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
          handleUpload={() => {
            console.log("dupload");
          }}
        />
        <Delete
          buttonClassName="!p-3 !rounded-full w-fit bg-lightRed "
          iconClassName="w-6 h-6 text-red "
          handleDelete={() => {
            console.log("delete");
          }}
        />
      </div>
    </div>
  );
}
