// import "./header.css";
// function Header(){
//     return(
//         <header className="header">
//             <h1>To Do List</h1> 
//             <p>Stay Organized, Stay Productive</p>
//         </header>
//     )
// }
// export default Header;

import { FiMenu, FiX } from "react-icons/fi";

import "./header.css";

function Header({ isMobileSidebarOpen, isMobileView, onToggleMobileSidebar }) {
    return(
        <header className="header">
            <div className="header-copy">
                <h1>To Do List</h1>
                <p>Stay Organized, Stay Productive</p>
            </div>

            {isMobileView && (
                <button
                    type="button"
                    className="header-menu-button"
                    onClick={onToggleMobileSidebar}
                    aria-label={isMobileSidebarOpen ? "Close sidebar" : "Open sidebar"}
                    aria-expanded={isMobileSidebarOpen}
                >
                    {isMobileSidebarOpen ? <FiX /> : <FiMenu />}
                </button>
            )}
        </header>
    )
}
export default Header;