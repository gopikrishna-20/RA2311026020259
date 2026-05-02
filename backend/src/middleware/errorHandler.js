
export function errorHandler(err, req, res, next) {
  const status = Number(err.statusCode || err.status || 500);
  const safeStatus = status >= 400 && status < 600 ? status : 500;

  const payload = {
    success: false,
    message: typeof err.message === 'string' ? err.message : 'Internal server error',
  };

  if (process.env.NODE_ENV === 'development') {
    payload.stack = err.stack;
  }

  // eslint-disable-next-line no-console
  console.error('[error]', safeStatus, payload.message);

  res.status(safeStatus).json(payload);
}

export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}
