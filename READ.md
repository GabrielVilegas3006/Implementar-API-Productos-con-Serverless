# productos-serverless

Boilerplate Serverless Framework (AWS / Node.js)

## Descripción

Proyecto inicial para Lambda en AWS usando Serverless Framework con Node.js.  
Incluye un handler básico que responde según `action` en el body:

- `create`
- `read`
- `update`
- `delete`

## Comandos

- `npm run start` — correr local con serverless-offline  
- `npm run deploy` — desplegar a AWS  
- `npm run remove` — eliminar stack en AWS  

## Notas

- Configura tus credenciales AWS con `aws configure` antes de desplegar.  
- Puedes probar localmente enviando POST requests a `http://localhost:3000/` con JSON:
  
```json
{
  "action": "create",
  "item": { "id": 1, "name": "Producto 1" }
}
