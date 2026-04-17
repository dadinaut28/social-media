const { Router } = require("express");
const { verifyToken } = require("./postsRouter");
const { getCommentsResponses } = require("../controllers/postsController");

const commentsResponsesRouter = Router();

commentsResponsesRouter.get("/", verifyToken, getCommentsResponses);

module.exports = commentsResponsesRouter;
