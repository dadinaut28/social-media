import { useState, useEffect } from "react";
import { apiUrl } from "../queries";
import { Button } from "../components/Button";
import { checkToken } from "../utils";
import { useNavigate } from "react-router";

export function ProfilePicture() {
  const [profilePicture, setProfilePicture] = useState(null);

  //To redirect user to login page when he is not connected
  const navigate = useNavigate();
  useEffect(() => {
    checkToken(navigate);
  });

  const postProfilePicture = async (e) => {
    e.preventDefault();
    try {
      if (!profilePicture) {
        alert("Veuillez d'abord choisir une image !");
        return;
      }
      const profileData = new FormData();
      profileData.append("profile-picture", profilePicture);

      await fetch(`${apiUrl}/api/users/profile`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("dadinaut_social_media_auth_token")}`,
        },
        body: profileData,
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="mt-15">
      <p>Choisir une photo de profil</p>
      <form onSubmit={postProfilePicture}>
        <input
          type="file"
          onChange={(e) => {
            setProfilePicture(e.target.files[0]);
          }}
        />
        <Button content="Valider" />
      </form>
    </div>
  );
}
