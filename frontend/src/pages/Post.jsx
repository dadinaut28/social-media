import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getPost, getUser } from "../queries";
import { PostButtonBar } from "../components/PostButtonBar";
import { CommentBox } from "../components/CommentBox";
import { checkToken } from "../utils";
import { ResponsesSection } from "../components/ResponsesSection";
import { NewResponseForm } from "../components/NewResponseForm";

export function Post() {
  const { postId } = useParams();
  const [post, setPost] = useState({});
  const [user, setUser] = useState({});
  const [postSectionWidth, setPostSectionWidth] = useState(0);
  const navigate = useNavigate();
  const postSectionRef = useRef(null);

  useEffect(() => {
    checkToken(navigate);
  }, [navigate]);

  useEffect(() => {
    if (!postId) return;

    (async function () {
      const post = await getPost(postId);
      setPost(post);
    })();
  }, [postId]);

  useEffect(() => {
    if (!post.user_id) return;

    (async function () {
      const user = await getUser(post.user_id);
      setUser(user);
    })();
  }, [post.user_id]);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setPostSectionWidth(entry.contentRect.width);
    });

    observer.observe(postSectionRef.current);
    return () => observer.disconnect();
  }, []);

  if (!post) return <h1>Chargement...</h1>;

  return (
    <div ref={postSectionRef} className="p-5 my-15 ">
      <div className="flex gap-2.5 items-center">
        <div className="border w-10 h-10 overflow-hidden border-gray-300 rounded-full">
          <img
            src={
              post.profile_picture_url &&
              post.profile_picture_url !== "some_url"
                ? post.profile_picture_url
                : ".././images/icons-person.png"
            }
            className="object-center object-cover"
            alt=""
          />
        </div>
        <p
          onClick={() => navigate(`/users/${post?.user_id}`)}
          className="hover:underline hover:cursor-pointer font-medium"
        >
          {user.firstname} {user.lastname}
        </p>
      </div>
      <div className="py-7 px-6 text-gray-800 leading-8">
        <p>{post.content}</p>
      </div>
      <PostButtonBar postId={post.id} userId={user.id} />
      <ResponsesSection />
      <NewResponseForm postSectionWidth={postSectionWidth} />
    </div>
  );
}
