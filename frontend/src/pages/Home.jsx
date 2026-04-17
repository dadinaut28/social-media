import { useEffect, useState } from "react";

import { Link, useNavigate, useOutletContext } from "react-router";
import { checkToken } from "../utils";
import { PostForm } from "../components/PostForm";
import { getAllPosts, getUserInfos } from "../queries";
import { PostCard } from "../components/PostCard";
import { NavBar } from "../components/NavBar";

export function Home() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState({});

  const { onLargeScreen } = useOutletContext();

  const loadPosts = async () => {
    const posts = await getAllPosts();
    setPosts(posts);
  };

  const getUser = async () => {
    const user = await getUserInfos();
    setUser(user);
  };

  useEffect(() => {
    getUser();
    loadPosts();
  }, []);
  // Vérifie le token pour rediriger l'utilisateur vers la page de connexion s'il n'est pas connecté
  useEffect(() => {
    checkToken(navigate);
  });

  return (
    <div className={`${!onLargeScreen && "w-full"} mt-15 pt-5 `}>
      <PostForm loadPosts={loadPosts} />
      <div>
        {posts.map((post) => {
          return <PostCard reloadPosts={loadPosts} key={post.id} post={post} />;
        })}
      </div>
    </div>
  );
}
