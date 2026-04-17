const { getUserFriends, deleteOneFriend, createNewFriend } = require("../db/queries")

async function getFriends(req, res){
    try {
        const userId = req.user.id
        const friends = await getUserFriends(userId)

        res.status(200).json({
            friends
        })
    }
    catch(err){
        console.log(err)
        res.sendStatus(500)
    }
}

async function deleteFriend(req, res){
    try {
        const { friendId }  = req.params
        // CONSOLE LOG
        console.log(friendId)
        await deleteOneFriend(friendId)

        res.sendStatus(200)
    }
    catch(err){
        console.log(err)
        res.sendStatus(500)
    }
}

async function createFriend(req, res){
    try {
        const userId = req.user.id
        const { friendId } = req.body

        await createNewFriend(userId, friendId)
    }
    catch(err){
        console.log(err)
        res.sendStatus(500)
    }
}

module.exports = {
    getFriends,
    deleteFriend,
    createFriend
}