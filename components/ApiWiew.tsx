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
  // пллоский массив для рендера
  const arrItems: ArrItem[] = [];

  const mapItems = new Map<string, ArrItem[]>();

  function getDataFromSchema(schema: OpenApiType) {
    // без привязки конкретного типа - автоматичекий тип падал в any
    const paths: Record<string, PathItemType> | undefined =
      schema.specification?.paths;

    if (!paths) return;

    for (const [path, pathData] of Object.entries(paths)) {
      //console.log("pathData :", pathData);

      if (pathData) {
        for (const methodData of [
          "get",
          "post",
          "put",
          "delete",
          "patch",
        ] as const) {
          if (!pathData[methodData]) continue;

          //console.log(pathData[methodData].tags);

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

    //console.log("arr :", arrItems);
    getMapItems();
  }

  getDataFromSchema(schemaOprenApi);

  function getMapItems() {
    console.log("arrItems :", arrItems);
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
  }

  return (
    <div className="w-full bg-gray-100 m-2">
      <h1>OpenApi</h1>
      <hr />
      <>
        {arrItems &&
          arrItems.map((item) => {
            if (!item) return null;

            return (
              <div key={item.key}>
                <div>{item.tag}</div>
                <div>{item.path}</div>
                <div>{item.method}</div>
                <div>{item.summary}</div>
                <hr />
              </div>
            );
          })}
      </>
    </div>
  );
};
