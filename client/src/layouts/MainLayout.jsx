import {
  useState,
  useRef,
  useEffect,
} from "react";

import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";

const MainLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const drawerRef = useRef(null);

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const drawer = drawerRef.current;

    if (!drawer) return;

    if (isMenuOpen && !drawer.open) {
      drawer.showModal();
    } else if (!isMenuOpen && drawer.open) {
      drawer.close();
    }
  }, [isMenuOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 1024px)"
    );

    const handleBreakpointChange = (event) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    mediaQuery.addEventListener(
      "change",
      handleBreakpointChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleBreakpointChange
      );
    };
  }, []);

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <Sidebar />

      <dialog
        ref={drawerRef}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        onClose={handleCloseMenu}
        onCancel={handleCloseMenu}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            handleCloseMenu();
          }
        }}
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[min(18rem,85vw)] max-w-none overflow-hidden border-0 bg-surface p-0 text-text-primary shadow-xl backdrop:bg-black/50"
      >
        <Sidebar
          isMobile
          onClose={handleCloseMenu}
        />
      </dialog>

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onMenuClick={() => setIsMenuOpen(true)}
          isMenuOpen={isMenuOpen}
        />

        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;