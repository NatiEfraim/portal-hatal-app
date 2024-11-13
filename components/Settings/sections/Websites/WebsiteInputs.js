import React from "react";
import InlineInput from "@components/ui/InlineInput";

export default function WebsiteInputs({ setData }) {
  return (
    <>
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
    </>
  );
}
