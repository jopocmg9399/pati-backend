/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_2387824824")

  // update collection data
  unmarshal({
    "createRule": "@request.auth.role = \"administrador\"",
    "deleteRule": "@request.auth.role = \"administrador\"",
    "listRule": "affiliate.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "updateRule": "@request.auth.role = \"administrador\"",
    "viewRule": "affiliate.id = @request.auth.id || @request.auth.role = \"administrador\""
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_2387824824")

  // update collection data
  unmarshal({
    "createRule": null,
    "deleteRule": null,
    "listRule": null,
    "updateRule": null,
    "viewRule": null
  }, collection)

  return app.save(collection)
})
