import { Link, useNavigate } from "react-router";
import { Button } from "./Button";

export function NavBar({ onLargeScreen, onHamburgerClick, onSmallScreen }) {
  const navigate = useNavigate();

  const deconnectUser = () => {
    localStorage.removeItem("dadinaut_social_media_auth_token");
    navigate("/login");
  };
  return (
    <nav className="flex items-center px-5 justify-between border-b border-gray-100 h-15 fixed bg-white w-full z-50">
      {onLargeScreen && <h1 className="text-2xl">Social</h1>}
      {!onLargeScreen && (
        <button onClick={onHamburgerClick}>
          <img
            className="w-8"
            src=".././images/hamburger.svg"
            alt="Icone hamburger"
          />
        </button>
      )}
      <ul className="flex gap-12 items-center">
        <Link to="/profile">
          <img
            className="w-7"
            src=".././images/icons-user-male.png"
            alt="profile icon"
          />
        </Link>
        <Link to="/">
          <img
            className="w-7"
            src=".././images/icons-home.png"
            alt="home icon"
          />
        </Link>

        <Link to="/">
          <img
            className="w-7"
            src=".././images/icons-user-groups.png"
            alt="friends icon"
          />
        </Link>
      </ul>
      {!onSmallScreen && (
        <Button
          onClick={deconnectUser}
          content="Déconnexion"
          className="bg-blue-500 text-white text-sm font-medium rounded-4xl py-1.5 px-4"
        />
      )}
    </nav>
  );
}
