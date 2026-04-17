export function ResponseRow({ response }) {
  return (
    <div>
      <div className="flex gap-2.5">
        <div className="w-8 h-8 rounded-full border border-gray-300 overflow-hidden">
          <img
            className="object-center object-cover"
            src={response.author_image_url}
            alt="Photo de profil de l'auteur de la réponse"
          />
        </div>
        <p>
          {response.author_firstname} {response.author_lastname}
        </p>
      </div>
      <p>{response.content}</p>
    </div>
  );
}
