/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_4092854851")

  // update collection data
  unmarshal({
    "createRule": "store.status = \"activa\" || store.owner.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "deleteRule": "store.status = \"activa\" || store.owner.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "listRule": "store.status = \"activa\" || store.owner.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "updateRule": "store.status = \"activa\" || store.owner.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "viewRule": "store.status = \"activa\" || store.owner.id = @request.auth.id || @request.auth.role = \"administrador\""
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_4092854851")

  // update collection data
  unmarshal({
    "createRule": null,
    "deleteRule": null,
    "listRule": "store.status = \"activa\" || @request.auth.role = \"propietario\" || @request.auth.role = \"administrador\"",
    "updateRule": null,
    "viewRule": "store.status = \"activa\" || @request.auth.role = \"propietario\" || @request.auth.role = \"administrador\""
  }, collection)

  return app.save(collection)
})
