export function UserInfo({ user, posts }) {
  const date = new Date(user?.date_of_birth);

  const formattedDate = date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mt-6 ml-5">
      <div className="flex gap-3">
        <div className="w-12 h-12 border border-gray-400 rounded-full overflow-hidden">
          <img
            className="object-cover object-center w-full"
            src={
              user?.profile_picture_url &&
              user?.profile_picture_url !== "some_url"
                ? user.profile_picture_url
                : ".././images/icons-user-male.png"
            }
            alt="Photo de profil de l'utilisateur"
          />
        </div>
        <div>
          <p className="font-medium text-lg">{`${user?.firstname} ${user?.lastname}`}</p>
          <p>{posts.length} publications</p>
        </div>
      </div>
      <p className="my-3 text-gray-600 font-medium">
        {user?.bio ? user?.bio : "Aucune bio"}
      </p>
      <h2 className="text-xl items-center font-medium">
        Informations personnelles
      </h2>
      {user?.living_city && (
        <p className="flex gap-2.5 my-3 text-gray-600 font-medium">
          <img
            className="w-6"
            src=".././images/icons-home.png"
            alt="Icone maison"
          />{" "}
          {user?.living_city}
        </p>
      )}
      <p className="flex items-center mt-3 gap-2.5 text-gray-600 font-medium">
        <img
          className="w-6"
          src=".././images/birthday-cake.png"
          alt="Icone maison"
        />{" "}
        {formattedDate}
      </p>
    </div>
  );
}
