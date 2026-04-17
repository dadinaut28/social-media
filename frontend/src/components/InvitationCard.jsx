import { addNewFriend, deleteOneInvitation } from "../queries";
import { Button } from "./Button";

export function InvitationCard({ invitation, loadInvitations }) {
  const deleteInvitation = async () => {
    await deleteOneInvitation(invitation.id);
    await loadInvitations();
  };
  /* REVIEW INVITATION DELETION AFTER CONFIRMATION 
  Find a way to automatically delete the invitation after his confirmation*/

  const confirmInvitation = async () => {
    await addNewFriend(invitation.user_id);
    await deleteOneInvitation(invitation.id);
    await loadInvitations();
  };

  return (
    <div className="flex gap-5 p-2 mb-5">
      <div className="">
        <img
          className="w-20 h-20 rounded-[100%] border border-gray-400"
          src={invitation.profile_picture_url}
          alt="Photo de profil"
        />
      </div>
      <div className="mt-3.5">
        <p className="text-gray-400">{`${invitation.firstname} ${invitation.lastname}`}</p>
        <div className="flex mt-2">
          <Button
            content="Confirmer"
            className="bg-blue-500 text-white rounded-md px-2 py-1"
            onClick={confirmInvitation}
          />
          <Button
            className="ml-3 bg-gray-300 rounded-md px-2"
            content="Supprimer"
            onClick={deleteInvitation}
          />
        </div>
      </div>
    </div>
  );
}
