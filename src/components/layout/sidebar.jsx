import { NavLink } from "react-router-dom";
import { FiCheckSquare, FiClock, FiChevronLeft, FiChevronRight, FiGrid, FiSun, FiX , FiMenu} from "react-icons/fi";

import "./sidebar.css";

function Sidebar({
    isSidebarCollapsed,
    isMobileSidebarOpen,
    isMobileView,
    onToggleSidebar,
    onCloseMobileSidebar,
}) {
    const primaryNav = [
        { to: "/", label: "All Tasks", icon: <FiCheckSquare />, end: true },
        { to: "/today", label: "Today", icon: <FiSun /> },
        { to: "/upcoming", label: "Upcoming", icon: <FiClock /> },
        { to: "/calendar", label: "Calendar", icon: <FiGrid /> },
    ];

    const isOpen = isMobileView ? isMobileSidebarOpen : true;
    const sidebarModeClass = isMobileView
        ? "is-mobile"
        : isSidebarCollapsed
            ? "is-collapsed"
            : "is-expanded";

    return (
        <>
            {isMobileView && isOpen && (
                <button 
                    type="button"
                    className="sidebar-overlay"
                    onClick={onCloseMobileSidebar}
                    aria-label="Close sidebar overlay"
                />
            )}

            <aside className={`sidebar ${sidebarModeClass} ${isOpen ? "is-open" : "is-closed"}`}>
                <div className="sidebar-top">
                    <div className="sidebar-brand">
                        <span className="sidebar-brand-mark">✓</span>
                        <span className="sidebar-brand-name">TaskFlow</span>
                    </div>

                    <button
                        type="button"
                        className="sidebar-toggle-button"
                        onClick={isMobileView ? onCloseMobileSidebar : onToggleSidebar}
                        aria-label={isMobileView ? "Close sidebar" : (isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar")}
                    >
                        {isMobileView ? <FiX /> : isSidebarCollapsed ? <FiMenu /> : <FiMenu />}
                    </button>
                </div>

                <nav className="sidebar-nav">
                    {/* <p className="sidebar-nav-heading">Navigation</p> */}
                    {primaryNav.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            onClick={isMobileView ? onCloseMobileSidebar : undefined}
                            className={({ isActive }) =>
                                `sidebar-nav-item ${isActive ? "active" : ""}`
                            }
                        >
                            <span className="sidebar-nav-icon">{item.icon}</span>
                            <span className="sidebar-nav-item-label">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>
            </aside>
        </>
    )
}
export default Sidebar;