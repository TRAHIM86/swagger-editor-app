// Validator может работать только на сервере, т.к. помимо
// строк может читать путь к файлу
"use server";

import { OpenApiType } from "@/types";
// библиотека проверки валидации openapi (готовая)
import { Validator } from "@seriousme/openapi-schema-validator";

// импорт готовых типов для openApi  из библиотеки
import type { OpenAPIV3, OpenAPIV3_1 } from "openapi-types";

export async function checkValidateSchema(
  apiText: string,
): Promise<OpenApiType> {
  // валидатор только после клика, чтобы не создавался при
  // каждом ререндере. Только если формат JSON / YAML
  const validatorApi = new Validator();

  const result = await validatorApi.validate(apiText);

  // specification - ответ валидатора в виде объекта т.е.
  // разбирает наш JSON / YAML и вернет объект даже если не валиден
  if (result.valid) {
    // приводим общий тип спецификации валитора Record<string, unknown> к
    // к точному OpenAPIV3.Document | OpenAPIV3_1.Document (библ openapi-types)
    const spec = validatorApi.specification as unknown as
      | OpenAPIV3.Document
      | OpenAPIV3_1.Document;

    return {
      isValid: true,
      specification: spec,
      errors: [],
    };
  } else {
    return {
      isValid: false,
      specification: null,
      errors: result.errors ?? [],
    };
  }
}
