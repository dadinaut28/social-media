import { useState } from "react";
import {
  addNewFriend,
  isUserFriend,
  removeFriend,
  sendInvitation,
} from "../queries";
import { useEffect } from "react";
import { Button } from "./Button";

export function SuggestionCard({ user }) {
  const [isFriend, setIsFriend] = useState(false);

  // Check if this user is friend with connected user
  const setFriendShipStatus = async () => {
    const friendshipStatus = await isUserFriend(user.id);
    setIsFriend(friendshipStatus);
  };

  useEffect(() => {
    setFriendShipStatus();
  }, []);

  const sendNewInvitation = async () => {
    await sendInvitation(user.id);
    // await setFriendShipStatus();
  };

  const removeOneFriend = async () => {
    await removeFriend(user.id);
  };

  return (
    <div>
      <div>
        <img src={user.profile_picture_url} alt="Photo de profil" />
      </div>
      <div>
        <p>{`${user.firstname} ${user.lastname}`}</p>
        {isFriend ? (
          <Button content="Retirer des amis" onClick={removeOneFriend} />
        ) : (
          <Button content="Ajouter" onClick={sendNewInvitation} />
        )}
      </div>
    </div>
  );
}
