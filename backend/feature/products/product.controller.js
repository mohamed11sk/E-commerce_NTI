const AppErorr = require("../../utiles/extracterorr");
const productServices = require("./product.services");

exports.getallproduct = async (req, res) => {
  const { product, Countproduct } = await productServices.getallproduct(
    req.query,
  );
  res.status(200).json({
    sucuss: true,
    productLength: Countproduct,
    result: product.length,
    data: product,
  });
};
exports.getdeletedprodeducts = async (req, res) => {
  const product = await productServices.getdeletedprodeducts();
  res.status(200).json({
    sucuss: true,
    data: product,
  });
};

exports.getstates = async (req, res) => {
  const strates = await productServices.getstates();
  res.status(200).json({
    sucuss: true,
    data: strates,
  });
};
exports.getoneproduct = async (req, res) => {
  const product = await productServices.getoneproduct(req.params.id);
  res.status(200).json({
    sucuss: true,
    data: product,
  });
};
exports.getoneproductbyslug = async (req, res) => {
  const product = await productServices.getoneproductbyslug(req.params.slug);
  res.status(200).json({
    sucuss: true,
    data: product,
  });
};
exports.creatproduct = async (req, res) => {
  const product = await productServices.creatproduct(req.body , req.file);
  res.status(201).json({
    sucuss: true,
    data: product,
  });
};
exports.updateproduct = async (req, res) => {
  const product = await productServices.updateproduct(req.params.id, req.body ,req.file);
  if (!product) throw new AppErorr(404, `is producrt not fount ${req.params}`);
  res.status(200).json({
    sucuss: true,
    data: product,
  });
};
exports.softdeletproduct = async (req, res) => {
  const product = await productServices.softdeletproduct(req.params.id);
  res.status(200).json({
    sucuss: true,
    data: product,
  });
};
exports.deletproduct = async (req, res) => {
  await productServices.deletproduct(req.params.id);
  res.status(204).json({
    sucuss: true,
  });
};
