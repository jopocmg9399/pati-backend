/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3800236418")

  // update collection data
  unmarshal({
    "createRule": "@request.auth.role = \"propietario\"",
    "deleteRule": "@request.auth.role = \"administrador\"",
    "listRule": "status = \"activa\" || owner.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "updateRule": "owner.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "viewRule": "status = \"activa\" || owner.id = @request.auth.id || @request.auth.role = \"administrador\""
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3800236418")

  // update collection data
  unmarshal({
    "createRule": null,
    "deleteRule": null,
    "listRule": "status = \"activa\" || @request.auth.role = \"propietario\" || @request.auth.role = \"administrador\"",
    "updateRule": null,
    "viewRule": "status = \"activa\" || @request.auth.role = \"propietario\" || @request.auth.role = \"administrador\""
  }, collection)

  return app.save(collection)
})
