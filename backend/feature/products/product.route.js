const route = require("express").Router();
const { upload } = require("../../cocfig/cloudinary");
const authentication = require("../../midelwareerorr/authmiddelware");
const restictTo = require("../../midelwareerorr/restictTo");
const validators = require("../../midelwareerorr/validators");
const {
  editproductvalidate,
  creatproductvalidate,
} = require("../../validatons/productvalidators");
const {
  getallproduct,
  getdeletedprodeducts,
  getstates,
  getoneproduct,
  creatproduct,
  updateproduct,
  softdeletproduct,
  deletproduct,
  getoneproductbyslug,
} = require("./product.controller");

route
  .route("/")
  .get( getallproduct)
  .post(
    upload("products").single("image"),
    validators(creatproductvalidate),
    creatproduct,
  );
route.route("/getdeletedprodeducts").get(authentication, restictTo("admin"),getdeletedprodeducts);
route.route("/getstates").get(getstates);
route.route("/slug/:slug").get(getoneproductbyslug);
route
  .route("/:id")
  .get(getoneproduct)
  .patch(
    upload("products").single("image"),
    validators(editproductvalidate),
    updateproduct,
  )
  .delete(deletproduct);
route.route("/:id/softdeletproduct").patch(softdeletproduct);

module.exports = route;
