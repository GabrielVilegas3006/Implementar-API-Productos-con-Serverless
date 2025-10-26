'use strict';
const AWS = require('aws-sdk');
const dynamo = new AWS.DynamoDB.DocumentClient();
const TABLE = process.env.TABLE_NAME;

module.exports.main = async (event) => {
  const body = event.body ? JSON.parse(event.body) : {};
  const method = event.httpMethod;

  try {
    switch (method) {
      case 'POST': // Create
        await dynamo.put({ TableName: TABLE, Item: body.item }).promise();
        return { statusCode: 200, body: JSON.stringify({ message: 'Producto creado', item: body.item }) };

      case 'GET': // Read
        if (!body.key) return { statusCode: 400, body: 'Se requiere id' };
        const getRes = await dynamo.get({ TableName: TABLE, Key: body.key }).promise();
        return { statusCode: 200, body: JSON.stringify(getRes.Item || {}) };

      case 'PUT': // Update
        await dynamo.put({ TableName: TABLE, Item: body.item }).promise();
        return { statusCode: 200, body: JSON.stringify({ message: 'Producto actualizado', item: body.item }) };

      case 'DELETE': // Delete
        if (!body.key) return { statusCode: 400, body: 'Se requiere id' };
        await dynamo.delete({ TableName: TABLE, Key: body.key }).promise();
        return { statusCode: 200, body: JSON.stringify({ message: 'Producto eliminado', key: body.key }) };

      default:
        return { statusCode: 400, body: 'Método no soportado' };
    }
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify(err) };
  }
};
