import { checkValidateSchema } from "./actions/checkValidateSchema";

// тип который возращает библиотечный валидатор схемы openApi, может быть
// разый. Автоматом вытягивается ТОТ тит КОТОРЫЙ вовзращает функция - валидатор
// т.е. из библиотеки сам вытянет тип для всех полей (особенно specification)
export type SchemaType = Awaited<ReturnType<typeof checkValidateSchema>>;
