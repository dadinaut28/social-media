const { Router } = require("express")
const { verifyToken } = require("./postsRouter")
const { getInvitations, createInvitation, deleteInvitation } = require("../controllers/invitationController")

const invitationRouter = Router()

invitationRouter.get("/", verifyToken, getInvitations)
invitationRouter.post("/", verifyToken, createInvitation)
invitationRouter.delete("/:invitationId", verifyToken, deleteInvitation)

module.exports = invitationRouter