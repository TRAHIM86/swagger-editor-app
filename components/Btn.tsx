import { btn, notActiveBtn } from "@/styles/styles";
import { BtnType } from "@/types";

export const Btn = ({ btnText, onClickFunc, disabled, type }: BtnType) => {
  return (
    <button
      {...(onClickFunc && { onClick: onClickFunc })}
      disabled={disabled}
      type={type}
      className={`${btn} ${disabled ? notActiveBtn : ""}`}
    >
      {btnText}
    </button>
  );
};
