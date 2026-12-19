const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");
const path = require("path");
const AppErorr = require("../utiles/extracterorr");

cloudinary.config({
  cloud_name: process.env.cloud_name,
  api_key: process.env.api_key,
  api_secret: process.env.api_secret,
});

const upload = (folder) => {
  const storage = new CloudinaryStorage({
    cloudinary: cloudinary,

    params: async (req, file) => {
      const foldername = `E-commerce/${folder ? folder : "general"}`;
      const classname = file.originalname
        .split(".")[0]
        .replace(/^[a-zA-Z]|\s+/g, "_");

      const public_id = `${classname}-${Date.now()}`;

      return {
        folder: foldername,
        allowed_formats: ["jpg", "jpeg", "png", "webp"],
        public_id: public_id,
      };
    },
  });

  return multer({
    storage: storage,
    limits: { fileSize: 4 * 1024 * 1024 },
  });
};

module.exports = {upload ,cloudinary};
