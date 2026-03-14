/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3527180448")

  // update collection data
  unmarshal({
    "createRule": "@request.auth.id != \"\"",
    "deleteRule": "@request.auth.role = \"administrador\"",
    "listRule": "store.owner.id = @request.auth.id || customer.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "updateRule": "store.owner.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "viewRule": "store.owner.id = @request.auth.id || customer.id = @request.auth.id || @request.auth.role = \"administrador\""
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3527180448")

  // update collection data
  unmarshal({
    "createRule": null,
    "deleteRule": null,
    "listRule": "@request.auth.role = \"propietario\" || @request.auth.role = \"administrador\"",
    "updateRule": null,
    "viewRule": "@request.auth.role = \"propietario\" || @request.auth.role = \"administrador\""
  }, collection)

  return app.save(collection)
})
