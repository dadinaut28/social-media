const jwt = require("jsonwebtoken");
const { Router } = require("express");
const {
  getPosts,
  createPost,
  likePost,
  removeLike,
  verifyLike,
  getPost,
  deletePost,
  patchPost,
} = require("../controllers/postsController");
const multer = require("multer");

const postsRouter = Router();

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    res.status(401).json({
      message: "Vous n'etes pas autorisé à accéder à cette ressource !",
    });
  } else {
    const token = authHeader.split(" ")[1];
    jwt.verify(token, process.env.JWT_SECRET_KEY, (err, user) => {
      if (err) {
        res.status(400).json({
          message: "Erreur token !!",
        });
      } else {
        req.user = user;
        next();
      }
    });
  }
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "_" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "_" + uniqueSuffix + ".jpg");
  },
});

const upload = multer({
  storage,
});

const uploadImage = (req, res) => {
  try {
    const { profilePicture } = req.body;
    // CONSOLE LOG
    console.log(req.body);
    if (!profilePicture) {
      upload.none();
    } else {
      upload.single("profilePicture");
    }
  } catch (err) {
    console.log(err);
  }
};

postsRouter.get("/", verifyToken, getPosts);
postsRouter.get("/:postId", verifyToken, getPost);
postsRouter.post("/", verifyToken, createPost);
postsRouter.delete("/:id", verifyToken, deletePost);
postsRouter.patch("/:id", verifyToken, patchPost);

postsRouter.get("/:postId/like", verifyToken, verifyLike);
postsRouter.post("/:postId/like", verifyToken, likePost);
postsRouter.delete("/:postId/like", verifyToken, removeLike);

module.exports = {
  postsRouter,
  verifyToken,
};
