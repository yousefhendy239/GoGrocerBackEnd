const multer = require("multer");

const memory = multer.memoryStorage();

const needed_img = (req, file, cb) => {
  const allowed_mimes = ["image/jpg", "image/png"];

  if (allowed_mimes.includes(file.mimetype)) {
    return cb(null, true);
  }

  return cb(new Error("Invalid image type"));
};

const upload = multer({
  storage: memory,
  needed_img,
  limits: {
    fileSize: 4 * 1024 * 1024,
  },
});

module.exports = upload;
