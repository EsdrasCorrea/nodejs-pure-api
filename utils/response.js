export function sendJSON(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  return res.end(JSON.stringify(data));
}

export function sendError(res, statusCode, message) {
  return sendJSON(res, statusCode, {
    error: message
  });
}