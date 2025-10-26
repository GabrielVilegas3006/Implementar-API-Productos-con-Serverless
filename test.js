const { main } = require('./handler');

const actions = [
  { action: 'create', item: { id: 1, name: 'Producto 1' } },
  { action: 'read', key: 1 },
  { action: 'update', item: { id: 1, name: 'Producto 1 actualizado' } },
  { action: 'delete', key: 1 },
  { action: 'invalid' } // prueba de acción no reconocida
];

async function test() {
  for (const evt of actions) {
    const event = { body: JSON.stringify(evt) };
    console.log(`\n--- Probando action: ${evt.action} ---`);
    const response = await main(event);
    console.log(response);
  }
}

test();
