const { Router } = require("express")
const { verifyToken } = require("./postsRouter")
const { getFriends, deleteFriend, createFriend } = require("../controllers/friendsController")

const friendsRouter = Router()

friendsRouter.get("/", verifyToken, getFriends)
friendsRouter.post("/", verifyToken, createFriend)
friendsRouter.delete("/:friendId", verifyToken, deleteFriend)

module.exports = friendsRouter