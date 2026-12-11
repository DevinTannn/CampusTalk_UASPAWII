function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let message = err.message || 'Terjadi kesalahan';

  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors).map(val => val.message).join(', ');
  }

  if (err.name === 'CastError') {
    status = 400;
    message = `Format ${err.path} tidak valid`;
  }

  if (err.code === 11000) {
    status = 400;
    message = 'Data unik sudah ada';
  }

  res.status(status).json({ message });
}

module.exports = errorHandler;