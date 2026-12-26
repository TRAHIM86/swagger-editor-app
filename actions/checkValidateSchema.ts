// Validator может работать только на сервере, т.к. помимо
// строк может читать путь к файлу
"use server";

// библиотека проверки валидации openapi (готовая)
import { Validator } from "@seriousme/openapi-schema-validator";

export async function checkValidateSchema(apiText: string) {
  // валидатор только после клика, чтобы не создавался при
  // каждом ререндере. Только если формат JSON / YAML
  const validatorApi = new Validator();

  const result = await validatorApi.validate(apiText);

  // specification - ответ валидатора в виде объекта т.е.
  // разбирает наш JSON / YAML и вернет объект даже если не валиден
  if (result.valid) {
    return {
      isValid: true,
      specification: validatorApi.specification,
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
