import { checkValidateSchema } from "./actions/checkValidateSchema";

// тип который возращает библиотечный валидатор схемы openApi, может быть
// разый. Автоматом вытягивается ТОТ тит КОТОРЫЙ вовзращает функция - валидатор
// т.е. из библиотеки сам вытянет тип для всех полей (особенно error)
export type SchemaType = Awaited<ReturnType<typeof checkValidateSchema>>;

export interface ChildProps {
  children?: React.ReactNode;
}

// кнопка стандартная
export interface BtnType {
  btnText?: string;
  onClickFunc?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}
