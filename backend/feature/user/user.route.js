const route = require("express").Router();
const { upload } = require("../../cocfig/cloudinary");
const {
  getalluser,
  getdeletedusers,
  getoneuser,
  getoneuserbyslug,
  updateuser,
  softdeletuser,
  deletuser,
} = require("./user.controller");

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
