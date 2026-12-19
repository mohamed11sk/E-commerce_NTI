const AppErorr = require("../../utiles/extracterorr");
const userServices = require("./user.services");

exports.getalluser = async (req, res) => {
  const { user, Countuser } = await userServices.getallusers(req.query);

  res.status(200).json({
    success: true,
    userLength: Countuser,
    result: user.length,
    data: user,
  });
};

exports.getdeletedusers = async (req, res) => {
  const user = await userServices.getdeleteduser();

  res.status(200).json({
    success: true,
    result: user.length,
    data: user,
  });
};

exports.getoneuser = async (req, res) => {
  const user = await userServices.getoneuser(req.params.id);

  res.status(200).json({
    success: true,
    data: user,
  });
};

exports.getoneuserbyslug = async (req, res) => {
  const user = await userServices.getoneuserbyslug(req.params.slug);

  res.status(200).json({
    success: true,
    data: user,
  });
};

exports.updateuser = async (req, res) => {
  const user = await userServices.updateuser(req.params.id, req.body, req.file);
  if (!user) throw new AppErorr(404, `is producrt not fount ${req.params}`);

  res.status(200).json({
    success: true,
    data: user,
  });
};

exports.softdeletuser = async (req, res) => {
  const user = await userServices.softdeletuser(req.params.id);

  res.status(200).json({
    success: true,
    data: user,
  });
};

exports.deletuser = async (req, res) => {
  await userServices.deletuser(req.params.id);

  res.status(204).json({
    sucuss: true,
  });
};
