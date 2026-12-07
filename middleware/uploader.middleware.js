const multer = require("multer");

const storage = multer.memoryStorage();

const needed_img = (req, file, next) => {
  const allowed_types = ["image/jpg", "image/png"];

  if (allowed_types.includes(file.mimetype)) {
    return next(null, true);
  }

  return next(new Error("img exte not allowed"));
};

const uploader = multer({
  storage,
  needed_img,
  limits: {
    fileSize: 4 * 1024 * 1024,
  },
});

module.exports = uploader;
