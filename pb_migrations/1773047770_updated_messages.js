/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_2605467279")

  // update collection data
  unmarshal({
    "deleteRule": "@request.auth.role = \"administrador\"",
    "listRule": "@request.auth.role = \"administrador\"",
    "updateRule": "@request.auth.role = \"administrador\"",
    "viewRule": "@request.auth.role = \"administrador\""
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_2605467279")

  // update collection data
  unmarshal({
    "deleteRule": null,
    "listRule": "@request.auth.id != \"\"",
    "updateRule": null,
    "viewRule": null
  }, collection)

  return app.save(collection)
})
