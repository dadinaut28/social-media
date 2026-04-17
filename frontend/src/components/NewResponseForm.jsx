import { useState } from "react";
import { Button } from "./Button";
import { Input } from "./Input";
import { createNewResponse } from "../queries";

export function NewResponseForm({ postSectionWidth, postId }) {
  const [newResponse, setNewResponse] = useState("");

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (newResponse) {
        const status = await createNewResponse(newResponse, postId);
        // if(status === 200)
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form className="fixed gap-4 flex bottom-0 items-center bg-white py-2">
      <input
        style={{ width: `calc(${postSectionWidth}px - 80px)` }}
        placeholder="Répondre..."
        className="text-sm border pl-1.5 border-gray-200 rounded-md py-2"
      />
      {/* <Button
        className="w-18 text-sm bg-blue-500 text-white py-1 "
        content="Répondre"
      /> */}
      <button
        value={newResponse}
        onChange={(e) => setNewResponse(e.target.value)}
      >
        <img className="w-8" src=".././images/message.png" alt="Icone envoi" />
      </button>
    </form>
  );
}
