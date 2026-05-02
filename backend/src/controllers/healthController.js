export function healthCheck(req, res) {
  res.status(200).json({
    success: true,
    message: 'Server running',
  });
}
