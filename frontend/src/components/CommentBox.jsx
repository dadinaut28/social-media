import { useEffect, useState } from "react";
import { Button } from "./Button";
import { Input } from "./Input";
import { getUser } from "../queries";

export function CommentBox({ comment }) {
  const [showResponsesSection, setShowResponsesSection] = useState(false);
  const [showResponseForm, setShowResponseForm] = useState(false);
  const [commentAuthor, setCommentAuthor] = useState({});

  const handleShowResponseButtonClick = () => {
    showResponsesSection
      ? setShowResponsesSection(false)
      : setShowResponsesSection(true);
  };

  const handleResponseButtonClick = () => {
    setShowResponseForm(true);
  };

  useEffect(() => {
    if (!comment.user_id) return;
    (async () => {
      const user = await getUser(comment.user_id);
      setCommentAuthor(user);
    })();
  }, [comment.user_id]);

  const profilePictureUrl =
    commentAuthor.profile_picture_url &&
    commentAuthor.profile_picture_url !== "some_url"
      ? commentAuthor.profile_picture_url
      : "../images/icons-person.png";

  return (
    <div className="my-12">
      <div className="flex gap-2.5 items-center">
        <img
          src={profilePictureUrl}
          alt="Photo de profil de l'auteur du commentaire"
          className="w-9 rounded-full border border-gray-200 h-9"
        />
        <p>
          {commentAuthor.firstname} {commentAuthor.lastname}
        </p>
      </div>
      <p className="my-6">{comment.content}</p>
      {showResponsesSection && (
        <div>
          <p>Response 1</p>
          <p>Response 2</p>
          <p>Response 3</p>
        </div>
      )}
      {showResponseForm && (
        <form className="flex items-center gap-3.5">
          <Input
            className="-translate-y-1/3 border border-black text-gray-500 rounded-lg px-1 py-1.5"
            placeholder="Entrez votre réponse..."
          />
          <Button
            className="bg-blue-600 text-white px-3 py-1.5 rounded-lg "
            content="Envoyer"
          />
        </form>
      )}
      <div className="flex gap-5">
        {!showResponseForm && (
          <Button
            className="font-bold hover:opacity-80"
            content="Répondre"
            onClick={handleResponseButtonClick}
          />
        )}
        <Button
          className="font-bold hover:opacity-80"
          onClick={handleShowResponseButtonClick}
          content={
            showResponsesSection ? "Fermer les réponses" : "Voir les réponses"
          }
        />
      </div>
    </div>
  );
}
