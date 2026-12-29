"use client";

import { useState } from "react";

// парсинг формата YAML
import * as yaml from "js-yaml";
import { checkValidateSchema } from "@/actions/checkValidateSchema";
import { textarea } from "@/styles/styles";
import { SchemaType } from "@/types";
import { Btn } from "./Btn";
import { ApiWiew } from "./ApiWiew";
import { exampleOpenApi } from "@/constants/data";

export const SchemaLoader = () => {
  // состояние инпута
  const [inputText, setInputText] = useState(exampleOpenApi);

  // состояние массив ошибок из валидатора openApi
  const [errors, setErrors] = useState<string[] | string>("");

  // состояние схемы - хранит саму проверенную схему
  // здесь тип unknown, т.к. очень большое описание типа
  const [validSchema, setValidSchema] = useState<SchemaType | null>(null);

  // глобальный формат текущего текста в openApi JSON / YAML
  const [format, setFormat] = useState<string | null>("");

  // помимо изменения состояния текста, при любом изменении теста
  // сбрасывает validSchema = null (т.е. проверить на валидность ЗАНОВО)
  // сбрасываем состняие глобального формат текста openApi
  function handleInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setInputText(e.target.value);
    setValidSchema(null);
    setFormat(null);
  }

  // состояния сообщения об успехе
  const [successMsg, setSuccessMsg] = useState("");

  // запуск проверки текста инпута на валид и прочее
  // проверяем на форматы. Записываем errors или successMsg
  const handleLoad = async () => {
    // обрезать пробелы
    const trimedText = inputText.trim();

    let formatData = "";

    // если пустая строка
    if (trimedText === "") {
      setErrors(["Введите формат спецификации"]);
      setSuccessMsg("");
      //console.log("Введите правильный формат");
      return;
    }

    // пробуем парсить как JSON
    try {
      JSON.parse(trimedText);
      //console.log("It is JSON");

      formatData = "json";
      //setFormat("json");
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
          //console.log("It is YAML");
          formatData = "yaml";

          //setFormat("yaml");
        } else {
          // пустой catch, просто идем дальшше
        }
      } catch {
        // пустой catch, просто идем дальшше
      }
    }

    //console.log("format :", format);

    if (formatData !== "json" && formatData !== "yaml") {
      //console.log("format :", format);
      setErrors(["Невалидный формат (JSON или YAML)"]);
      setSuccessMsg("");
      //console.log("Неправильный формат");
      //return;
    }

    const isApiValid = await checkValidateSchema(inputText);
    setValidSchema(isApiValid);
    setFormat(formatData);

    //console.log("API валидация :", isApiValid);
  };

  //console.log("Спецификация :", validSchema?.specification);

  // менять форматы json - yaml (только если валидный ответ после проверки!)
  function toogleFormat(oldFormat: string | null) {
    if (oldFormat === "json") {
      const yamlFormat = yaml.dump(validSchema?.specification);
      setInputText(yamlFormat);
      setFormat("yaml");
    } else if (oldFormat === "yaml") {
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
    <div className="flex flex-row">
      <div className="flex flex-col w-1/4">
        <textarea
          value={inputText}
          onChange={(e) => handleInput(e)}
          placeholder="Втавьте или напишите верный формат (JSON or YAML)"
          rows={15}
          cols={20}
          className={textarea}
        />

        <Btn btnText="LOAD" onClickFunc={handleLoad} type="button" />
        <Btn
          btnText="FORMAT"
          onClickFunc={() => toogleFormat(format)}
          disabled={!validSchema?.isValid}
          type="button"
        />

        {errors && <p>{errors}</p>}
        {successMsg && <p>{successMsg}</p>}

        <p className="text-xl">Current format: {format}</p>

        <label>
          Загрузить файл
          <input
            type="file"
            accept=".json,.yaml,.yml"
            onChange={(e) => loadFile(e)}
            className="hidden"
          />
        </label>
      </div>

      {validSchema && <ApiWiew schemaOprenApi={validSchema} />}
    </div>
  );
};
