import clsx from "clsx";

export default function InlineInput({
  label,
  nameId,
  containerStyles,
  labelStyles,
  inputStyles,
  readOnly,
  handleChange,
  value,
  tabIndex,
}) {
  return (
    <div
      className={clsx(
        "flex-1  flex  items-center rounded-lg text-m justify-center    whitespace-nowrap border border-transparent ",
        containerStyles
      )}
    >
      <label
        htmlFor={nameId}
        className={clsx("w-fit bg-transparent py-3 px-10 ", labelStyles)}
      >
        {label}
      </label>

      <input
        id={nameId}
        tabIndex={tabIndex}
        name={nameId}
        type="text"
        placeholder="---"
        value={value}
        onChange={handleChange}
        readOnly={readOnly}
        className={clsx(
          "w-1/2 py-3 bg-transparent outline-none text-right truncate text-blue placeholder:text-blue",
          inputStyles
        )}
      />
    </div>
  );
}
