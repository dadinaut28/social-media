import { useState } from "react";
import { Button } from "./Button";
import { createPost } from "../queries";
import { Input } from "./Input";

export function PostForm({ loadPosts }) {
  const [postContent, setPostContent] = useState("");

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (postContent) {
        await createPost(postContent);
        await loadPosts();
        setPostContent("");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form onSubmit={handleFormSubmit} className="flex items-center gap-3 ml-5">
      <Input
        className="border sm:70 w-52 text-gray-800 px-1.5 border-gray-200 py-1 rounded-lg -translate-y-1/3"
        value={postContent}
        onChange={setPostContent}
        placeholder="Ecrivez quelque chose..."
      />

      <Button
        disabled={!postContent}
        content="Publier"
        className="px-2.5 disabled:opacity-50  font-semibold py-1 bg-blue-500 text-white cursor-pointer rounded-md"
      />
    </form>
  );
}
