import { Link, useNavigate } from "react-router";

export function SideBar({
  onLargeScreen,
  showSideBar,
  onSmallScreen,
  onLinkClick,
}) {
  const navigate = useNavigate();

  const deconnectUser = () => {
    localStorage.removeItem("dadinaut_social_media_auth_token");
    navigate("/login");
  };

  return (
    <aside
      className={`${!onLargeScreen && "fixed bottom-0 top-0 z-20"} ${!showSideBar && "-translate-x-full"} mt-15 ${onLargeScreen ? "w-1/5" : "w-48"} pt-5 pl-5 border-r border-gray-100 min-h-screen bg-white transition-transform `}
    >
      <div className="links-container fixed flex flex-col gap-6">
        <Link onClick={onLinkClick} to="/friends" className="text-xl">
          Amis
        </Link>
        <Link onClick={onLinkClick} to="/invitations" className="text-xl">
          Invitations
        </Link>
        {onSmallScreen && (
          <button
            className="flex items-center gap-2 text-sm text-white bg-blue-500 font-medium rounded-md px-3 py-1 w-fit"
            onClick={deconnectUser}
          >
            <img
              className="w-4"
              src=".././images/logout.svg"
              alt="Icone logout"
            />
            Déconnexion
          </button>
        )}
      </div>
    </aside>
  );
}
