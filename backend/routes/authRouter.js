const { Router } = require("express")
const { registerUser, loginUser, verifyTokenValidity } = require("../controllers/authController.js")

const authRouter = Router()

authRouter.post("/register", registerUser)
authRouter.post("/login", loginUser)
authRouter.post("/verify", verifyTokenValidity)

module.exports = authRouter