import WebsiteAddImage from "./WebsiteAddImage";
import WebsiteInputs from "./WebsiteInputs";

export default function PopupConent({ data, setData }) {
  console.log(data);

  return (
    <div className="flex px-10  gap-3 ">
      <div className=" flex flex-col gap-2">
        <WebsiteAddImage />
      </div>
      <div className="flex flex-col gap-2">
        <WebsiteInputs />
      </div>
    </div>
  );
}
