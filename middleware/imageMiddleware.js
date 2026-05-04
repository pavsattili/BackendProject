const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
const maxFileSize = 5 * 1024 * 1024;

const imageMiddleware = (req, res, next) => {
  const file = req.file;

  if (!file) {
    return res.status(400).json({ success: false, message: "Image file is required." });
  }

  if (!allowedTypes.includes(file.mimetype)) {
    return res.status(400).json({ success: false, message: "Unsupported image type." });
  }

  if (file.size > maxFileSize) {
    return res.status(400).json({ success: false, message: "Image size exceeds 5MB." });
  }

  next();
};

export default imageMiddleware;
