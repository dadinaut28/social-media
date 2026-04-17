import { useEffect, useState } from "react";
import { checkToken } from "../utils";
import { useNavigate } from "react-router";
import { getUserInfos, getUserPosts } from "../queries";
import { PostCard } from "../components/PostCard";
import { UserInfo } from "../components/UserInfo";

export function Profile() {
  const [userPosts, setUserPosts] = useState([]);
  const [user, setUser] = useState();
  const navigate = useNavigate();

  const loadData = async () => {
    const userPosts = await getUserPosts(user.id);
    setUserPosts(userPosts);
  };

  useEffect(() => {
    checkToken(navigate);
  });

  useEffect(() => {
    (async () => {
      const user = await getUserInfos();
      setUser(user);
    })();
  }, []);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const userPosts = await getUserPosts(user.id);
      setUserPosts(userPosts);
    })();
  }, [user]);

  return (
    <div className="mt-15 pt-1">
      <UserInfo user={user} posts={userPosts} />
      <div className="mt-10">
        <h2 className="ml-5 text-2xl font-medium text-center">
          Mes publications
        </h2>
        {userPosts.map((post) => {
          return <PostCard reloadPosts={loadData} key={post.id} post={post} />;
        })}
      </div>
    </div>
  );
}
