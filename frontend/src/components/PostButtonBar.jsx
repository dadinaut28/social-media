import { useEffect } from "react";
import { isPostAlreadyLiked, likePost, removeLike } from "../queries";
import { Button } from "./Button";
import { useState } from "react";
import { Input } from "./Input";

export function PostButtonBar({ userId, postId }) {
  const [isAlreadyLiked, setIsAlreadyLiked] = useState(false);
  const [showCommentForm, setShowCommentForm] = useState(false);

  useEffect(() => {
    if (!postId) return;
    (async () => {
      const isAlreadyLiked = await isPostAlreadyLiked(postId);
      setIsAlreadyLiked(isAlreadyLiked);
    })();
  }, [postId]);

  const setPostLikeStatus = async () => {
    const postIsAlreadyLiked = await isPostAlreadyLiked(postId);
    setIsAlreadyLiked(postIsAlreadyLiked);
  };

  const handleLikeButtonClick = async () => {
    if (isAlreadyLiked) {
      await removeLike(postId);
      await setPostLikeStatus();
    } else {
      await likePost(postId);
      await setPostLikeStatus();
    }
  };

  const handleCommentButtonClick = () => {
    setShowCommentForm((v) => !v);
  };

  const likeButtonContent = isAlreadyLiked ? (
    <img
      className="w-7"
      src=".././images/icons-like-filled.png"
      alt="filled like icon"
    />
  ) : (
    <img
      className="w-7"
      src=".././images/icons-like-empty.png"
      alt="empty like icon"
    />
  );

  return (
    <div>
      <div className="flex gap-3">
        <Button
          onClick={handleLikeButtonClick}
          className="w-8"
          content={likeButtonContent}
        />
        <Button
          onClick={handleCommentButtonClick}
          className="w-8"
          content={<img src="../images/icons-comment.png" alt="Comment Icon" />}
        />
      </div>
      {showCommentForm && (
        <form className="flex gap-2 items-center">
          <Input
            className="-translate-y-1/3 border border-black text-gray-500 p-1 rounded-lg"
            placeholder="Laisser un commentaire..."
          />
          <Button
            className="bg-blue-600 rounded-lg text-white px-2.5 py-1.5 "
            content="Commenter"
          />
        </form>
      )}
    </div>
  );
}
