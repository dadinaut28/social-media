import "./App.css";
import { Outlet } from "react-router";
import { NavBar } from "./components/NavBar";
import { SideBar } from "./components/SideBar";
import { useEffect, useRef, useState } from "react";
import { getUserInfos } from "./queries";

function App() {
  const [connectedUser, setConnectedUser] = useState([]);

  const appRef = useRef(null);
  const [onLargeScreen, setOnLargeScreen] = useState();
  const [showSideBar, setShowSideBar] = useState(false);
  const [onSmallScreen, setOnSmallScreen] = useState();

  const handleHamburgerClick = () => {
    setShowSideBar((v) => !v);
  };

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 780) {
        if (!showSideBar) setShowSideBar(true);
        setOnLargeScreen(true);
      } else if (entry.contentRect.width < 780) {
        if (onLargeScreen === true) {
          setShowSideBar(false);
        }
        setOnLargeScreen(false);
        if (entry.contentRect.width < 452) {
          setOnSmallScreen(true);
        } else {
          setOnSmallScreen(false);
        }
      }
    });

    observer.observe(appRef.current);
    return () => observer.disconnect();
  }, [onLargeScreen, showSideBar]);

  useEffect(() => {
    (async () => {
      const user = await getUserInfos();
      setConnectedUser(user);
    })();
  }, []);

  const handleLinkClick = () => {
    setShowSideBar(false);
  };

  return (
    <div ref={appRef}>
      <NavBar
        onLargeScreen={onLargeScreen}
        onHamburgerClick={handleHamburgerClick}
        onSmallScreen={onSmallScreen}
      />
      <div className="flex">
        <SideBar
          onLinkClick={handleLinkClick}
          onLargeScreen={onLargeScreen}
          showSideBar={showSideBar}
          onSmallScreen={onSmallScreen}
        />
        <div className={`${onLargeScreen ? "w-4/5" : "w-full"}`}>
          <Outlet context={{ connectedUser, onLargeScreen, showSideBar }} />
        </div>
      </div>
    </div>
  );
}

export default App;
