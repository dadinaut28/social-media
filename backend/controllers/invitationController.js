const { getUserInvitations, createNewInvitation, deleteOneInvitation } = require("../db/queries")

async function getInvitations(req, res){
    try {
        const userId = req.user.id
        const invitations = await getUserInvitations(userId)

        res.status(200).json({
            invitations
        })
    }
    catch(err){
        console.log(err)
        res.sendStatus(500)
    }
}

async function createInvitation(req, res){
    try {
        const receiverId = req.body.receiverId
        const userId = req.user.id
        await createNewInvitation(userId, receiverId)
    }
    catch(err){
        console.log(err)
        res.sendStatus(500)
    }
}

async function deleteInvitation(req, res){
    try {
        const { invitationId } = req.params
        await deleteOneInvitation(invitationId)

        res.status(200).json({
            message: "L'invitation a bien été supprimée"
        })
    }
    catch(err){
        console.log(err)
        res.sendStatus(500)
    }
}

module.exports = {
    getInvitations,
    createInvitation,
    deleteInvitation
}