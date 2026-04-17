import { useState } from "react";
import { Button } from "./Button";

export function ResponsesGroup({ response }) {
  const [showResponses, setShowResponses] = useState(false);
  return (
    <div>
      <div className="flex gap-2.5 items-center">
        <div className="w-8 h-8 rounded-full border border-gray-300 overflow-hidden">
          <img
            className="object-center object-cover"
            src={
              response.author_image_url
                ? response.author_image_url
                : ".././images/icons-user-male.png"
            }
            alt="Photo de profil de l'auteur de la réponse"
          />
        </div>
        <p className="font-medium">
          {response.author_firstname} {response.author_lastname}
        </p>
      </div>
      <p className="my-4 text-gray-800 pl-4">{response.content}</p>
      <div className="mb-5">
        {response.responses.length > 0 && (
          <Button
            onClick={() => setShowResponses((v) => !v)}
            className="text-sm font-medium"
            content={
              showResponses ? "Fermer les réponses" : "Voir les réponses"
            }
          />
        )}
      </div>
      {response.responses.length > 0 && (
        <div className="ml-5 pl-4 border-l-2 border-gray-100">
          {response.responses.length > 0 &&
            showResponses &&
            response.responses.map((_response) => (
              <ResponsesGroup response={_response} />
            ))}
        </div>
      )}
    </div>
  );
}
