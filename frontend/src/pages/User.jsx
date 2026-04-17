import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getUser, getUserPosts } from "../queries";
import { UserInfo } from "../components/UserInfo";
import { PostCard } from "../components/PostCard";
import { checkToken } from "../utils";

export function User() {
  const [user, setUser] = useState();
  const [posts, setPosts] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    checkToken(navigate);
  }, [navigate]);

  useEffect(() => {
    if (!id) return;
    (async () => {
      const user = await getUser(id);
      console.log(user);
      setUser(user);
    })();
  }, [id]);

  useEffect(() => {
    if (!id) return;
    (async () => {
      const posts = await getUserPosts(id);
      setPosts(posts);
    })();
  }, [id]);

  return (
    <div className="mt-15 pt-1">
      <UserInfo user={user} posts={posts} />
      <div className="mt-10">
        <h2 className="text-center text-xl font-medium">Publications</h2>
        <div>
          {posts.map((post) => (
            <PostCard post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
