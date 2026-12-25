"use client";

import { useState } from "react";

// парсинг формата YAML
import * as yaml from "js-yaml";
import { validateSchema } from "@/actions/validateSchema";

export const SchemaLoader = () => {
  // состояние инпута
  const [inputText, setInputText] = useState("");

  // состояние массив ошибок из валидатора openApi
  const [errors, setErrors] = useState<string[]>([]);

  // состояние схемы - хранит саму проверенную схему
  // здесь тип unknown, т.к. очень большое описание типа
  const [validSchema, setValidSchema] = useState<unknown>(null);

  // состояния сообщения об успехе
  const [successMsg, setSuccessMsg] = useState("");

  // запуск проверки текста инпута на валид и прочее
  // проверяем на форматы. Записываем errors или successMsg
  const handleLoad = async () => {
    // если пустая строка
    if (inputText.trim() === "") {
      setErrors(["Введите формат спецификации"]);
      setSuccessMsg("");
      console.log("Введите правильный формат");
      return;
    }

    let format: "json" | "yaml" | null = null;

    // пробуем парсить как JSON
    try {
      JSON.parse(inputText);
      console.log("It is JSON");
      format = "json";
    } catch {
      // пустой catch, просто идем дальшше
    }

    if (format === null) {
      // пробуем парсить как YAML
      try {
        const isYAML = yaml.load(inputText);

        if (typeof isYAML === "object" && isYAML !== null) {
          console.log("It is YAML");
          format = "yaml";
        } else {
          // пустой catch, просто идем дальшше
        }
      } catch {
        // пустой catch, просто идем дальшше
      }
    }

    if (format === null) {
      setErrors(["Не валидный формат (JSON или YAML)"]);
      setSuccessMsg("");
      console.log("Неправильный формат");
      return;
    }

    const isApiValid = await validateSchema(inputText);

    console.log("API валидация :", isApiValid);
  };

  return (
    <div>
      <textarea
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Втавьте или напишите верный формат (JSON or YAML)"
        rows={20}
        cols={80}
      />
      <button type="button" onClick={handleLoad}>
        Load
      </button>
    </div>
  );
};
