/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3292755704")

  // update collection data
  unmarshal({
    "createRule": "@request.auth.role = \"administrador\" || @request.auth.role = \"propietario\"",
    "deleteRule": "@request.auth.role = \"administrador\"",
    "listRule": "",
    "updateRule": "@request.auth.role = \"administrador\"",
    "viewRule": ""
  }, collection)

  // remove field
  collection.fields.removeById("relation4283914359")

  // add field
  collection.fields.addAt(2, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text919518557",
    "max": 0,
    "min": 0,
    "name": "descriptio",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(3, new Field({
    "hidden": false,
    "id": "select2063623452",
    "maxSelect": 1,
    "name": "status",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "select",
    "values": [
      "Activa",
      "Pendiente",
      "Eliminada"
    ]
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3292755704")

  // update collection data
  unmarshal({
    "createRule": "store.owner.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "deleteRule": "store.owner.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "listRule": "store.owner.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "updateRule": "store.owner.id = @request.auth.id || @request.auth.role = \"administrador\"",
    "viewRule": "store.owner.id = @request.auth.id || @request.auth.role = \"administrador\""
  }, collection)

  // add field
  collection.fields.addAt(2, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_3800236418",
    "hidden": false,
    "id": "relation4283914359",
    "maxSelect": 1,
    "minSelect": 0,
    "name": "store",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  // remove field
  collection.fields.removeById("text919518557")

  // remove field
  collection.fields.removeById("select2063623452")

  return app.save(collection)
})
