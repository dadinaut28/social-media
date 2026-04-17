import { useEffect } from "react";
import { getAllUsers } from "../queries";
import { useState } from "react";
import { SuggestionCard } from "../components/SuggestionCard";

export function Suggests() {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const users = await getAllUsers();
    setUsers(users);
    console.log(users);
  };
  useEffect(() => {
    loadUsers();
  }, []);
  return (
    <div>
      <h1>Suggestions d'amis</h1>
      {users.map((user) => {
        return <SuggestionCard key={user.id} user={user} />;
      })}
    </div>
  );
}
