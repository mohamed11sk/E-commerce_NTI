const { cloudinary } = require("../cocfig/cloudinary");

const cleanupImage = async (req) => {
  const files = [
    ...(req.file ? [req.file] : []),
    ...(req.files
      ? Array.isArray(req.files)
        ? req.files
        : Object.values(req.files).flat()
      : []),
  ];

  await Promise.all(
    files.map(async (file) => {
      await cloudinary.uploader.destroy(file.filename);
    }),
  );
};

module.exports = cleanupImage;
