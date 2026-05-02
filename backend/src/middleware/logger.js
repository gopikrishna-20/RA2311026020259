/**
 * Request / response logger: method, path, time, status.
 */
export function requestLogger(req, res, next) {
  const started = Date.now();

  res.on('finish', () => {
    const ms = Date.now() - started;
    const line = `${req.method} ${req.originalUrl} ${res.statusCode} ${ms}ms`;
    // eslint-disable-next-line no-console
    console.log(`[${new Date().toISOString()}] ${line}`);
  });

  next();
}
