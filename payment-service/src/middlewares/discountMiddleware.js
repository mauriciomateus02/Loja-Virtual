export const applyDiscount = (req, res, next) => {
  const dm = req.app.locals.decisionModel;
  if (dm?.features?.payment?.discountEnabled) {
    if (req.body && req.body.amount) {
      req.body.amount = Number(req.body.amount) * 0.9;
      req.headers['x-applied-discount'] = '10%';
    }
  }
  next();
};
