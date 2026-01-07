exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.typeOfUser)) {
      return res.status(403).json({ msg: 'Forbidden' });
    }
    next();
  };
};