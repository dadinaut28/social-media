const pool = require("../db/pool")
const { getOtherUsers, getOneUser } = require("../db/queries")

async function changeProfilePicture (req, res){
    const userId = req.user.id
    const imageUrl = `${process.env.API_URL}/uploads/${req.file.filename}`
    console.log(imageUrl)

    try {
        await pool.query("UPDATE users SET profile_picture_url = $1 WHERE id = $2", [imageUrl, userId])
        res.json({
            message: "La photo de profil a été changée avec succès !!"
        })
    }
    catch(err){

    }
}

// Get the list of all users without the connected one
async function getAllOtherUsers(req, res){
    try {
        const userId = req.user.id
        const allOtherUsers = await getOtherUsers(userId)

        res.status(200).json({
            users: allOtherUsers
        })
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message: "Une erreur s'est produite !"
        })
    }
}

async function verifyFriendship (req, res){
    try {
        const userId = req.user.id
        const { potentialFriendId } = req.body

        const { rows } = await pool.query("SELECT * FROM friends WHERE (user_id = $1 AND friend_id = $2) OR (user_id = $2 AND friend_id = $1)", [userId, potentialFriendId])
        const friend = rows[0]

        if(!friend){
            res.status(404).json({
                message: "L'utilisateur entré ne fait pas partie de la liste d'amis de l'utilisateur connecté !"
             })
        }
        else {
            res.status(200).json({
                message: "L'utilisateur entré fait partie de la liste d'amis de l'utilisateur connecté !"
            })
        }
    }
    catch(err){
        // CONSOLE LOG
        console.log(err)
        res.status(500).json({
            message: "Une erreur s'est produite !!"
        })
    }
}

async function getUser(req, res){
    try {
        const userId = req.params.id
        const user = await getOneUser(userId)

        res.status(200).json({user})
    }
    catch(err){
        res.status(400).json({
            message: "Une erreur s'est produite !"
        })
    }
}




module.exports = {
    changeProfilePicture,
    getAllOtherUsers,
    verifyFriendship,
    getUser
}
