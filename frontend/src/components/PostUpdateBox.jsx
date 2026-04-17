import { useState } from "react";
import { Button } from "./Button";
import { updatePost } from "../queries";

export function PostUpdateBox({ post, onCloseButtonClick, reloadPosts }) {
  const [postContent, setPostContent] = useState(post?.content);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const status = await updatePost(post.id, postContent);
      if (status === 200) {
        // TO REVIEW
        onCloseButtonClick();
        reloadPosts();
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className="fixed w-[80vw] md:w-[40vw] left-1/2 top-1/2 -translate-x-1/2 rounded-md shadow p-4 bg-white z-20 border border-gray-100"
    >
      <button
        onClick={onCloseButtonClick}
        className="absolute w-7 top-1 right-2"
      >
        <img src=".././images/close_icon.svg" alt="Icone close" />
      </button>
      <textarea
        value={postContent}
        onChange={(e) => setPostContent(e.target.value)}
        className="block mt-6 w-full border border-gray-100 p-1.5 rounded-md text-sm font-medium"
      >
        {/* {postContent} */}
      </textarea>
      <Button
        disabled={!postContent}
        className="bg-blue-600 disabled:opacity-50 rounded-md text-white text-sm font-medium py-1 px-2.5 mt-2"
        content="Valider"
      />
    </form>
  );
}
