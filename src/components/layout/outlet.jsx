// // import {Outlet} from "react-router-dom";
// // import Header from "./header";
// // import Footer from "./footer";
// // import Sidebar from "./sidebar";

// // function Layout() {
// //     return(
// //         <div className="app-shell">
// //             <Sidebar />
            
// //             <main className="app-main">
// //                 <Header />
// //                 <div className="main-content">
// //                     <Outlet />
// //                 </div> 
// //                 <Footer />
// //             </main>

// //         </div>
// //     )
// // }
// // export default Layout;


import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./header";
import Footer from "./footer";
import Sidebar from "./sidebar";

function Layout() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  
  const [isMobileView, setIsMobileView] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }
    return window.innerWidth <= 768; 
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const handleChange = (event) => {
      setIsMobileView(event.matches);
      setIsMobileSidebarOpen(false);
    };

    handleChange(mediaQuery);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
    } else {
      mediaQuery.addListener(handleChange);
    }
    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, []);

  const desktopSidebarWidth = isMobileView ? "0px" : (isSidebarCollapsed ? "88px" : "220px");

  return (
    <div 
      className={`app-shell ${isMobileView ? "is-mobile-view" : "is-desktop-view"}`} 
      style={{ "--sidebar-offset": desktopSidebarWidth }}
    >
      <Sidebar 
        isSidebarCollapsed={isSidebarCollapsed}
        isMobileSidebarOpen={isMobileSidebarOpen}
        isMobileView={isMobileView}
        onToggleSidebar={() => setIsSidebarCollapsed((current) => !current)}
        onCloseMobileSidebar={() => setIsMobileSidebarOpen(false)}
      />
      <main className="app-main">
        <Header 
          isMobileSidebarOpen={isMobileSidebarOpen}
          isMobileView={isMobileView}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen((current) => !current)}
        />
        <div className="main-content">
          <Outlet />
        </div>
        <Footer />
      </main>
    </div>
  )
}

export default Layout;
