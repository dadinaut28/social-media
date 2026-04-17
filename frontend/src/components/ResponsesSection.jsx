const rawResponses = [
  {
    id: "1",
    content: "Première réponse de ce post",
    user_id: "1",
    post_id: "3",
    parent_id: null,
    author_firstname: "John",
    author_lastname: "Doe",
  },
  {
    id: "2",
    content: "Deuxième réponse de ce post",
    user_id: "1",
    post_id: "3",
    parent_id: null,
    author_firstname: "John",
    author_lastname: "Doe",
  },
  {
    id: "3",
    content: "Réponse enfant de la réponse 2",
    user_id: "1",
    post_id: "3",
    parent_id: "2",
    author_firstname: "John",
    author_lastname: "Doe",
  },
  {
    id: "4",
    content: "Réponse enfant de la réponse 2",
    user_id: "1",
    post_id: "3",
    parent_id: "2",
    author_firstname: "John",
    author_lastname: "Doe",
  },
  {
    id: "5",
    content: "Réponse enfant de la réponse 1",
    user_id: "1",
    post_id: "3",
    parent_id: "1",
    author_firstname: "John",
    author_lastname: "Doe",
  },
  {
    id: "6",
    content: "Réponse enfant de la réponse 1",
    user_id: "1",
    post_id: "3",
    parent_id: "1",
    author_firstname: "John",
    author_lastname: "Doe",
  },
];

import { useEffect, useState } from "react";
import { getPostResponses } from "../queries";
import { ResponsesGroup } from "./ResponsesGroup";

function arrangePostResponses(rawResponses) {
  // extract parent responses in raw responses
  const parentResponses = rawResponses.filter(
    (response) => response.parent_id === null,
  );

  // insert in a response its child responses
  function insertChildren(response) {
    const childResponses = rawResponses.filter(
      (_response) => _response.parent_id === response.id,
    );
    return { ...response, responses: childResponses };
  }

  function insertChildResponses(responses) {
    return responses.map((_response) => insertChildren(_response));
  }

  return insertChildResponses(parentResponses).map((response) => {
    if (response.responses.length > 0) {
      return {
        ...response,
        responses: insertChildResponses(response.responses),
      };
    } else {
      return response;
    }
  });
}

export function ResponsesSection({ postId }) {
  const [responses, setResponses] = useState([]);

  useEffect(() => {
    (async () => {
      const responses = await getPostResponses(postId);
      setResponses(responses);
    })();
  }, [postId]);

  return (
    <div className="mt-8 text-sm">
      {arrangePostResponses(rawResponses).map((response) => (
        <ResponsesGroup response={response} />
      ))}
    </div>
  );
}
