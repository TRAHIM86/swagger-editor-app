import { ArrItem, OpenApiType, PathItemType } from "@/types";

export const ApiWiew = ({
  schemaOprenApi,
}: {
  schemaOprenApi: OpenApiType;
}) => {
  //console.log("! :", schemaOprenApi);

  const arr: ArrItem[] = [];

  function getDataFromSchema(schema: OpenApiType) {
    // без привязки конкретного типа - автоматичекий тип падал в any
    const paths: Record<string, PathItemType> | undefined =
      schema.specification?.paths;

    if (!paths) return;

    for (const [path, pathData] of Object.entries(paths)) {
      console.log("pathData :", pathData);

      if (pathData) {
        for (const methodData of [
          "get",
          "post",
          "put",
          "delete",
          "patch",
        ] as const) {
          if (!pathData[methodData]) continue;

          arr.push({
            key: `${path}_${methodData}`,
            path: path,
            method: methodData,
            summary: pathData[methodData]?.summary,
            tags: pathData[methodData]?.tags,
            deprecated: pathData[methodData]?.deprecated,
            operation: pathData[methodData],
          });
        }
      }
    }

    console.log("arr :", arr);
  }

  getDataFromSchema(schemaOprenApi);

  return (
    <div className="w-full bg-gray-100 m-2">
      <h1>OpenApi</h1>
      <>
        {schemaOprenApi.specification?.paths &&
          Object.entries(schemaOprenApi.specification?.paths).map(
            ([path, pathData]: [string, PathItemType | undefined]) => {
              if (!pathData) return null;

              return (
                <div key={path}>
                  <div>{path}</div>
                </div>
              );
            },
          )}
      </>
    </div>
  );
};
