import { getAllUsers, addUser, removeUser, getUserById} from '../services/userService.js';
import { sendJSON, sendError } from '../utils/response.js';

export function getUsers(req, res) {
  const result = getAllUsers();
  return sendJSON(res, 200, result);
}

export function getUser(req, res, id) {
  const index = Number(id);

  if (isNaN(index) || index < 0) {
    return sendError(res, 400, 'Invalid user index');
  }

  const user = getUserById(index);

  if (!user) {
    return sendError(res, 404, 'User not found');
  }

  return sendJSON(res, 200, user);
}

export function createUser(req, res) {
  let body = '';

  req.on('data', chunk => {
    body += chunk;
  });

  req.on('end', () => {
    try {
      const newUser = JSON.parse(body);

      if (!newUser.name || typeof newUser.name !== 'string') {
        return sendError(res, 400, 'Invalid name');
      }

      if (!newUser.email || !newUser.email.includes('@')) {
        return sendError(res, 400, 'Invalid email');
      }

      const user = addUser(newUser);

      return sendJSON(res, 201, {
        message: 'User created successfully',
        user
      });
    } catch (error) {
      return sendError(res, 400, 'Invalid JSON');
    }
  });
}

export function deleteUser(req, res, id) {
  const index = Number(id);

  if (isNaN(index) || index < 0) {
    return sendError(res, 400, 'Invalid user index');
  }

  const user = removeUser(index);

  if (!user) {
    return sendError(res, 404, 'User not found');
  }

  return sendJSON(res, 200, {
    message: 'User deleted',
    user
  });
}