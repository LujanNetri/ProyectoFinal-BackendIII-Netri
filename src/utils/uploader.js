import __dirname from "./index.js";
import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {

    if (file.fieldname === "petImage") {
      cb(null, path.join(__dirname, "../public/pets"));
    } else if (file.fieldname === "documents") {
      cb(null, path.join(__dirname, "../public/documents"));
    } else {
      cb(null, path.join(__dirname, "../public/others"));
    }
  },

  filename: function (req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const uploader = multer({ storage });

export default uploader;