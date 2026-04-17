export function CommentResponseBox({ response }) {
  return (
    <div className="flex gap-3">
      <img
        src={response.profile_picture_url}
        alt="Photo de profil de l'utilisateur"
      />
      <div className="bg-gray-400 rounded-lg p-2">
        <p>{response.content}</p>
      </div>
    </div>
  );
}
