# productos-serverless

Proyecto Serverless Framework: API CRUD de Productos con DynamoDB

---

## Descripción

Este proyecto implementa una API CRUD para la tabla DynamoDB `ProductosTable` usando **Lambda** y **API Gateway**, gestionado con **Serverless Framework**.

El objetivo fue desplegar la API en AWS y documentar el proceso de desarrollo y despliegue.

---

## Pasos realizados para el despliegue

### 1. Preparación del entorno
- Instalar Node.js y npm.
- Instalar Serverless Framework:

```bash
npm install -g serverless
Verificar versión:

bash
Copiar código
serverless --version
Configurar AWS CLI con credenciales del usuario admin:

bash
Copiar código
aws configure
AWS Access Key ID y Secret Access Key

Región: us-east-2

Formato: json

Verificar que las credenciales funcionan:

bash
Copiar código
aws sts get-caller-identity
2. Crear proyecto Serverless (boilerplate)
Crear carpeta y proyecto:

bash
Copiar código
mkdir productos-serverless
cd productos-serverless
npm init -y
npm install --save-dev serverless serverless-offline
Crear handler.js con función main para manejar create, read, update, delete.

Crear serverless.yml con configuración de provider AWS, runtime Node.js, funciones y eventos HTTP.

Añadir scripts en package.json:

json
Copiar código
"scripts": {
  "start": "sls offline start",
  "deploy": "sls deploy",
  "remove": "sls remove"
}
3. Licencia de Serverless Framework
Crear cuenta gratuita en https://app.serverless.com

Copiar License Key y pegar en la terminal cuando Serverless lo solicitó.

4. Prueba local
Probar Lambda localmente:

bash
Copiar código
node test.js
Verificar todas las acciones (create, read, update, delete).

5. Despliegue en AWS
Comando para desplegar la API:

bash
Copiar código
npm run deploy
Serverless Framework creó:

Lambda: productos-crud-dev-api

API Gateway con endpoints POST, GET, PUT, DELETE

Roles de IAM necesarios

Conexión con DynamoDB ProductosTable

Endpoints desplegados:

Método	URL
POST	https://5ycimt3wg5.execute-api.us-east-2.amazonaws.com/dev/productos
GET	https://5ycimt3wg5.execute-api.us-east-2.amazonaws.com/dev/productos
PUT	https://5ycimt3wg5.execute-api.us-east-2.amazonaws.com/dev/productos
DELETE	https://5ycimt3wg5.execute-api.us-east-2.amazonaws.com/dev/productos

6. Prueba en Postman / curl
POST (Crear producto):

json
Copiar código
{
  "item": { "id": 1, "name": "Producto 1", "price": 10 }
}
GET (Leer producto):

json
Copiar código
{
  "key": { "id": 1 }
}
PUT (Actualizar producto):

json
Copiar código
{
  "item": { "id": 1, "name": "Producto 1 actualizado", "price": 12 }
}
DELETE (Eliminar producto):

json
Copiar código
{
  "key": { "id": 1 }
}
Todos los requests se hacen al mismo endpoint /productos.

7. Comandos útiles
bash
Copiar código
npm run start    # Correr local con serverless-offline
npm run deploy   # Desplegar en AWS
npm run remove   # Eliminar stack de AWS