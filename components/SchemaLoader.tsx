"use client";

import { useState } from "react";

// парсинг формата YAML
import * as yaml from "js-yaml";
import { checkValidateSchema } from "@/actions/checkValidateSchema";
import { btn, notActiveBtn, textarea } from "@/styles/styles";
import { SchemaType } from "@/types";

export const SchemaLoader = () => {
  // состояние инпута
  const [inputText, setInputText] = useState("");

  // состояние массив ошибок из валидатора openApi
  const [errors, setErrors] = useState<string[]>([]);

  // состояние схемы - хранит саму проверенную схему
  // здесь тип unknown, т.к. очень большое описание типа
  const [validSchema, setValidSchema] = useState<SchemaType | null>(null);

  // глобальный формат текущего текста в openApi JSON / YAML
  const [format, setFormat] = useState<string>("");

  // помимо изменения состояния текста, при любом изменении теста
  // сбрасывает validSchema = null (т.е. проверить на валидность ЗАНОВО)
  // сбрасываем состняие глобального формат текста openApi
  function handleInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setInputText(e.target.value);
    setValidSchema(null);
    setFormat("Неправильный формат");
  }

  // состояния сообщения об успехе
  const [successMsg, setSuccessMsg] = useState("");

  // запуск проверки текста инпута на валид и прочее
  // проверяем на форматы. Записываем errors или successMsg
  const handleLoad = async () => {
    // обрезать пробелы
    const trimedText = inputText.trim();

    // если пустая строка
    if (trimedText === "") {
      setErrors(["Введите формат спецификации"]);
      setSuccessMsg("");
      console.log("Введите правильный формат");
      return;
    }

    // пробуем парсить как JSON
    try {
      JSON.parse(trimedText);
      console.log("It is JSON");
      setFormat("json");
    } catch {
      // пустой catch, просто идем дальшше
    }

    // нужна проверка на начало строки не с "{" или "[", т.к. фортмат JSON
    // любой строки внутри читает как YAML (а должен быть НЕВАЛИД!)
    if (!trimedText.startsWith("{") && !trimedText.startsWith("[")) {
      // пробуем парсить как YAML
      try {
        const isYAML = yaml.load(trimedText);

        if (typeof isYAML === "object" && isYAML !== null) {
          console.log("It is YAML");
          setFormat("yaml");
        } else {
          // пустой catch, просто идем дальшше
        }
      } catch {
        // пустой catch, просто идем дальшше
      }
    }

    if (format === null) {
      setErrors(["Невалидный формат (JSON или YAML)"]);
      setSuccessMsg("");
      console.log("Неправильный формат");
      return;
    }

    const isApiValid = await checkValidateSchema(inputText);
    setValidSchema(isApiValid);

    console.log("API валидация :", isApiValid);
  };

  console.log("ValidSchema :", validSchema);

  // менять форматы json - yaml (только если валидный ответ после проверки!)
  function toogleFormat(text: string, oldFormat: string | null) {
    if (oldFormat === "json") {
      //const jsonParsed = JSON.parse(text);
      const yamlFormat = yaml.dump(validSchema);
      setInputText(yamlFormat);
      setFormat("yaml");
    } else if (oldFormat === "yaml") {
      //const yamlLoaded = yaml.load(text);
      const jsonFormat = JSON.stringify(validSchema?.specification, null, 2);
      setInputText(jsonFormat);
      setFormat("json");
    }
  }

  function loadFile(e: React.ChangeEvent<HTMLInputElement>) {
    const loadedFile = e.target.files?.[0];
    if (!loadedFile) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const currentText = event.target?.result;

      if (typeof currentText === "string") {
        setInputText(currentText);
      }
    };

    reader.readAsText(loadedFile);
  }

  return (
    <div>
      <textarea
        value={inputText}
        onChange={(e) => handleInput(e)}
        placeholder="Втавьте или напишите верный формат (JSON or YAML)"
        rows={15}
        cols={80}
        className={textarea}
      />
      <button type="button" onClick={handleLoad} className={btn}>
        Load
      </button>

      <button
        type="button"
        onClick={() => toogleFormat(inputText, format)}
        className={`${btn} ${notActiveBtn}`}
        disabled={!validSchema}
      >
        Format
      </button>
      <p className="text-xl">Current format: {format}</p>
      <label>
        Загрузить файл
        <input
          type="file"
          accept=".json,.yaml,.yml"
          onChange={(e) => loadFile(e)}
        />
      </label>
    </div>
  );
};
