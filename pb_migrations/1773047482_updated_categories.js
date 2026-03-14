/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3292755704")

  // update collection data
  unmarshal({
    "createRule": "store.owner.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "deleteRule": "store.owner.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "listRule": "store.owner.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "updateRule": "store.owner.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "viewRule": "store.owner.id = @request.auth.id || @request.auth.role = \"administrador\""
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3292755704")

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
