const {
  getResponses,
  deleteResponse,
  postResponse,
  patchResponse,
} = require("../controllers/responsesController.js");

const { Router } = require("express");
const { verifyToken } = require("./postsRouter");

const responsesRouter = Router();

responsesRouter.get("/", verifyToken, getResponses);
responsesRouter.post("/", verifyToken, postResponse);
responsesRouter.delete("/:id", verifyToken, deleteResponse);
responsesRouter.patch("/:id", verifyToken, patchResponse);

module.exports = responsesRouter;
