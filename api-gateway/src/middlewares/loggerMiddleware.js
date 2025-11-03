import morgan from 'morgan';

export const configurarLogger = (habilitado) => {
  if (!habilitado) {
    return (req, res, next) => next();
  }
  return morgan(':method :url :status :response-time ms');
};
