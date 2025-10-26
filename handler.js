'use strict';

module.exports.main = async (event) => {
  const body = event.body ? JSON.parse(event.body) : {};
  const action = body.action;

  switch (action) {
    case 'create':
      return {
        statusCode: 200,
        body: JSON.stringify({ message: 'Create received', item: body.item || null }),
      };
    case 'read':
      return {
        statusCode: 200,
        body: JSON.stringify({ message: 'Read received', key: body.key || null }),
      };
    case 'update':
      return {
        statusCode: 200,
        body: JSON.stringify({ message: 'Update received', item: body.item || null }),
      };
    case 'delete':
      return {
        statusCode: 200,
        body: JSON.stringify({ message: 'Delete received', key: body.key || null }),
      };
    default:
      return {
        statusCode: 400,
        body: JSON.stringify({ message: 'Action no reconocida' }),
      };
  }
};
