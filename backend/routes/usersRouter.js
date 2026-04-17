const { Router } = require("express")
const { verifyToken } = require("./postsRouter")
const multer = require("multer")
const pool = require('../db/pool.js')
const { changeProfilePicture, getUser, getAllOtherUsers, verifyFriendship } = require("../controllers/usersController")

const usersRouter = Router()

usersRouter.get("/me", verifyToken, async (req, res) => {

    try {
        const userId = req.user.id
        const { rows } = await pool.query("SELECT * FROM users WHERE id = $1", [userId])

        const user = rows[0]
        res.status(200).json({
            user
        })
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message: "Une erreur s'est produite !!"
        })
    }

})

usersRouter.get('/:id', getUser)

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/")
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '_' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '_' + uniqueSuffix + '.jpg')
    }
})

const upload = multer({
    storage
})

usersRouter.post("/profile", verifyToken, upload.single("profile-picture"), changeProfilePicture)
usersRouter.get("/", verifyToken, getAllOtherUsers)
usersRouter.post("/friendship/verify", verifyToken, verifyFriendship)
// usersRouter.post("/friendship", verifyToken, add)
module.exports = usersRouter