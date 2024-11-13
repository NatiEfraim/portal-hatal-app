import { Trash2 } from "lucide-react";
import React from "react";
import Button from "./Button";
import clsx from "clsx";

export default function Delete({
  uuid,
  handleDelete,
  isDisabled,
  buttonClassName,
  iconClassName,
  tabIndex,
}) {
  return (
    <Button
      type="button"
      tabIndex={tabIndex}
      className={buttonClassName}
      title="Delete Button"
      disabled={isDisabled}
      onClick={() => handleDelete(uuid)}
    >
      <Trash2 className={clsx("text-red", iconClassName)} />
    </Button>
  );
}
