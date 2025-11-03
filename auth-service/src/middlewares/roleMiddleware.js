export const verificarPapel = (rolesPermitidos) => (req, res, next) => {
  const usuario = req.user;
  if (!usuario || !rolesPermitidos.includes(usuario.role))
    return res.status(403).json({ erro: 'Acesso negado.' });
  next();
};
