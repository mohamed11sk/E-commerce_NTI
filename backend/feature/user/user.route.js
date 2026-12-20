const route = require("express").Router();
const { upload } = require("../../cocfig/cloudinary");
const authentication = require("../../midelwareerorr/authmiddelware");
const restictTo = require("../../midelwareerorr/restictTo");
const {
  getalluser,
  getdeletedusers,
  getoneuser,
  getoneuserbyslug,
  updateuser,
  softdeletuser,
  deletuser,
} = require("./user.controller");

route.use(authentication, restictTo("admin"));

route.get("/", getalluser);
route.get("/getdeletedusers", getdeletedusers);
route.get("/slug/:slug", getoneuserbyslug);
route
  .route("/:id")
  .get(getoneuser)
  .patch(upload("users").single("image"), updateuser)
  .delete(deletuser);
route.patch("/:id/softdelete", softdeletuser);

module.exports = route;
