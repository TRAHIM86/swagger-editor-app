import { checkValidateSchema } from "./actions/checkValidateSchema";

// библиотека типов для openapi. Можно вытянуть
import type { OpenAPIV3, OpenAPIV3_1 } from "openapi-types";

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

/*********************** ТИПЫ OPENAPI из библиотеки ***********************/

// тип схемы (возвращает валидатор приводя к openapi-types) чтобы не
// возвращал общий тип, где если isValid: true - может быть specification: null
// OpenAPIV3.Document | OpenAPIV3_1.Document - ТИП ВСЕЙ СПЕЦИФИКАЦИИ
export type OpenApiType =
  | {
      isValid: true;
      specification: OpenAPIV3.Document | OpenAPIV3_1.Document;
      errors: [];
    }
  | {
      isValid: false;
      specification: null;
      errors: string | unknown[];
    };

// тип одного конкретного пути (напримео содержит доступные для этого URL //
// HTTP-методы get, post, put, delete и общие для пути параметры)
export type PathItemType =
  | OpenAPIV3.PathItemObject
  | OpenAPIV3_1.PathItemObject
  | undefined;

// тип массива для рендера wiew с параметрами
export type ArrItem = {
  key: string;
  path: string;
  method: string;
  summary: string | undefined;
  tags: string[] | undefined;
  deprecated: boolean | undefined;
  operation:
    | OpenAPIV3.OperationObject
    | OpenAPIV3_1.OperationObject
    | undefined;
};
