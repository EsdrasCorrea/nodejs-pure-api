import { createServer } from 'node:http';
import { getAllUsers, addUser, removeUser, getUserById } from './services/userService.js';
import { getUsers, getUser, createUser, deleteUser } from './controllers/userController.js';

export function sendJSON(res, statusCode, data) { 
    res.statusCode = statusCode; 
    res.setHeader('Content-Type', 'application/JSON');
    return res.end(JSON.stringify(data)); 
}

export function sendError(res, statusCode, message) {
    return sendJSON(res, statusCode, {
        error: message
    });
}
// ==== Routes ====

const routes = {
  'GET /users': getUsers,
  'POST /users': createUser,
  'DELETE /users': deleteUser,
  'GET /user': getUser
};

const server = createServer((req, res) => {
  const urlParts = req.url.split('/');
  const basePath = `/${urlParts[1]}`;
  const id = urlParts[2];

  const key = `${req.method} ${basePath}`;

  const route = routes[key];

  if (route) {
    return route(req, res, id); // 👈 passando o id
  }

  res.statusCode = 404;
  return res.end('Route not found');
});

server.listen(3000, () => { // Inicia o servidor na porta 3000 e define a função de callback para quando o servidor estiver pronto
    console.log('Server running on http://localhost:3000'); // Imprime uma mensagem no console indicando que o servidor está rodando
});