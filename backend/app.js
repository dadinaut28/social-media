require("dotenv").config();

const express = require("express");
const cors = require("cors");
const pool = require("./db/pool.js");
const authRouter = require("./routes/authRouter");
const { postsRouter, verifyToken } = require("./routes/postsRouter");
const usersRouter = require("./routes/usersRouter.js");
const invitationRouter = require("./routes/invitationRouter.js");
const friendsRouter = require("./routes/friendsRouter.js");
const responsesRouter = require("./routes/responsesRouter.js");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads/"));
app.use("/api/auth", authRouter);
app.use("/api/posts", postsRouter);
app.use("/api/users", usersRouter);
app.use("/api/invitations", invitationRouter);
app.use("/api/friends", friendsRouter);
app.use("/api/responses", responsesRouter);

app.listen(8080, () => {
  console.log("Le serveur est en cours d'exécution sur le port 8080 !!");
});
