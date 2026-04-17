import { useState, useEffect } from "react";
import {
  createComment,
  deleteOnePost,
  isPostAlreadyLiked,
  likePost,
  removeLike,
} from "../queries";
import { Button } from "./Button";
import { Input } from "./Input";
import { useNavigate, useOutletContext } from "react-router";
import { PostUpdateBox } from "./PostUpdateBox";

export function PostCard({ post, reloadPosts }) {
  const [comment, setComment] = useState("");
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [isAlreadyLiked, setIsAlreadyLiked] = useState(false);
  const [showOptionsBox, setShowOptionsBox] = useState(false);
  const [showPostDeletionConfirmationBox, setShowPostDeletionConfirmationBox] =
    useState(false);
  const [showUpdatePostBox, setShowUpdatePostBox] = useState(false);
  const navigate = useNavigate();
  const { connectedUser } = useOutletContext();

  useEffect(() => {
    const setPostLikeStatus = async () => {
      const postIsAlreadyLiked = await isPostAlreadyLiked(post.id);
      setIsAlreadyLiked(postIsAlreadyLiked);
    };
    setPostLikeStatus();
  }, [post.id]);

  const createNewComment = async (e) => {
    e.preventDefault();
    if (comment) {
      await createComment(post.id, comment);
      setShowCommentBox(false);
    }
  };

  const setPostLikeStatus = async () => {
    const postIsAlreadyLiked = await isPostAlreadyLiked(post.id);
    setIsAlreadyLiked(postIsAlreadyLiked);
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

  const handleLikeButtonClick = async () => {
    if (isAlreadyLiked) {
      await removeLike(post.id);
      await setPostLikeStatus();
    } else {
      await likePost(post.id);
      await setPostLikeStatus();
    }
  };

  return (
    <div className="mb-5 border-b border-gray-100 relative">
      {showOptionsBox && connectedUser.id === post.author_id && (
        <div className="text-sm font-medium absolute right-15 -top-1.5 border border-gray-50 shadow py-2.5 px-4 rounded-md bg-white">
          <Button
            onClick={() => {
              setShowUpdatePostBox(true);
              setShowOptionsBox(false);
            }}
            className="block text-blue-600"
            content="Modifier"
          />
          <Button
            onClick={() => {
              setShowPostDeletionConfirmationBox(true);
              setShowOptionsBox(false);
            }}
            className="mt-4 text-red-600"
            content="Supprimer"
          />
        </div>
      )}
      {showUpdatePostBox && (
        <PostUpdateBox
          onCloseButtonClick={() => setShowUpdatePostBox(false)}
          post={post}
          reloadPosts={reloadPosts}
        />
      )}
      {showPostDeletionConfirmationBox && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 w-70 rounded-md py-3 px-2 font-medium border border-gray-50 shadow bg-white text-sm">
          <p>Voulez-vous vraiment supprimer cette publication ?</p>
          <div className="flex gap-5 mt-4">
            <Button
              onClick={async () => {
                await deleteOnePost(post.id);
                await reloadPosts();
                setShowPostDeletionConfirmationBox(false);
              }}
              className="bg-blue-600 text-white px-2.5 rounded-sm"
              content="Oui"
            />
            <Button
              onClick={() => setShowPostDeletionConfirmationBox(false)}
              className="bg-red-600 text-white px-2.5 rounded-sm"
              content="Non"
            />
          </div>
        </div>
      )}
      <div className="p-4">
        <div className="flex items-center">
          <img
            className="w-10 h-10 rounded-[100%] border border-gray-300 mr-2"
            src={
              post.profile_picture_url &&
              post.profile_picture_url !== "some_url"
                ? post.profile_picture_url
                : ".././images/icons-person.png"
            }
            alt="Photo de profil"
          />
          <p
            onClick={() => navigate(`/users/${post?.author_id}`)}
            className="font-medium hover:underline hover:cursor-pointer"
          >{`${post.firstname} ${post.lastname}`}</p>
          <button
            onClick={() => setShowOptionsBox((v) => !v)}
            className="ml-auto"
          >
            <img
              className=""
              src=".././images/three_dots_icon.svg"
              alt="Icone ellipsis"
            />
          </button>
        </div>
        <p
          onClick={() => {
            navigate(`/posts/${post.id}`);
          }}
          className="my-2.5 cursor-pointer leading-8"
        >
          {post.content}
        </p>
        <div className="flex gap-4 mt-8">
          <Button
            className="cursor-pointer"
            content={likeButtonContent}
            onClick={handleLikeButtonClick}
          />

          <Button
            content={
              <img
                className="w-7 ml-1.5 cursor-pointer"
                src=".././images/icons-comment.png"
                alt="comment icon"
              />
            }
            onClick={() => {
              showCommentBox
                ? setShowCommentBox(false)
                : setShowCommentBox(true);
            }}
          />
        </div>
      </div>
      {showCommentBox && (
        <form
          onSubmit={createNewComment}
          className={`p-4 rounded-2xl flex gap-5 items-center my-1`}
        >
          <input
            value={comment}
            onChange={(e) => {
              setComment(e.target.value);
            }}
            className="w-74 bg-white px-2 py-1 rounded-md text-sm font-medium border border-gray-200"
            placeholder="Laissez un commentaire..."
          />
          {comment && <Button content="Send" className="bg-red-500" />}
        </form>
      )}
    </div>
  );
}
