const cloudinary = require("../config/cloudinary");
const upload_to_cloudinary = (buffer) => {
  return new Promise((res, rej) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "GoGrocer",
        resource_type: "image",
      },
      (err, data) => {
        if (err) return rej(err);

        res({
          url: data.secure_url,
          img_id: data.public_id,
        });
      },
    );
    stream.end(buffer);
  });
};
module.exports = upload_to_cloudinary;
