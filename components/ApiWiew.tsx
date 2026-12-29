import { ArrItem, OpenApiType, PathItemType } from "@/types";

// сдесь и Array и new Map с операциями. Сделано специално - не дублирование
// Array - если буду делать например фильтр или поиск
// new Map - для рендера. Под "общим" ключом tag (раздел в запросах)
// собираею запросы (например запросы по Pets или по Search)

export const ApiWiew = ({
  schemaOprenApi,
}: {
  schemaOprenApi: OpenApiType;
}) => {
  // пллоский массив. Из него далее получаю new Map для рендера. Сам массив
  // надо будет для работы с filter, sort, find.
  const arrItems: ArrItem[] = [];

  // new Map - для рендера, чтоюбы под общим ключом "tag" собрать операции
  // т.е. разделы в запросах (инфа в комментах выше в голове)
  const mapItems = new Map<string, ArrItem[]>();

  function getDataFromSchema(schema: OpenApiType) {
    // без привязки конкретного типа - автоматичекий тип падал в any
    const paths: Record<string, PathItemType> | undefined =
      schema.specification?.paths;

    if (!paths) return;

    // перебираем основные запросы (потом можно расширить) - покроет 99%
    for (const [path, pathData] of Object.entries(paths)) {
      if (pathData) {
        for (const methodData of [
          "get",
          "post",
          "put",
          "delete",
          "patch",
        ] as const) {
          if (!pathData[methodData]) continue;

          arrItems.push({
            key: `${path}_${methodData}`,
            path: path,
            method: methodData,
            summary: pathData[methodData].summary,
            tag: pathData[methodData].tags?.[0] || "default",
            deprecated: pathData[methodData].deprecated ?? false,
            operation: pathData[methodData],
          });
        }
      }
    }
  }

  getDataFromSchema(schemaOprenApi);

  console.log("RENDER");

  // функия заполнить на основе массива - new Map
  function getMapItems() {
    arrItems.forEach((item) => {
      if (mapItems.has(item.tag)) {
        const prev = mapItems.get(item.tag);

        if (prev) {
          mapItems.set(item.tag, [...prev, item]);
        }
      } else {
        mapItems.set(item.tag, [item]);
      }
    });

    return [...mapItems];
  }

  const renderData = getMapItems();
  console.log("renderData :", renderData);

  return (
    <div className="w-full bg-gray-100 m-2">
      <h1 className="text-xl text-gray-500">OpenApi</h1>
      <hr />
      <>
        {renderData &&
          renderData.map(([tag, items]) => {
            if (!tag) return null;

            return (
              <div key={tag}>
                <div className="text-xl text-red-500">{tag}</div>
                {items.map((item) => {
                  return (
                    <div key={item.key}>
                      <div>{item.path}</div>
                      <div>{item.method}</div>
                      <div>{item.summary}</div>
                      <hr className="border-t border-dashed border-gray-400" />
                    </div>
                  );
                })}
                <hr></hr>
              </div>
            );
          })}
      </>
    </div>
  );
};
