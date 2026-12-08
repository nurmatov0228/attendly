import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";
import {
    FiBarChart2,
    FiCheck,
    FiCheckSquare,
    FiGrid,
    FiLogOut,
    FiUsers,
} from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa";
import "./Sidebar.scss";

const NAV_ITEMS = [
    { to: "/dashboard", key: "dashboard", icon: FiGrid },
    { to: "/attendance", key: "takeAttendance", icon: FiCheckSquare },
    { to: "/reports", key: "reports", icon: FiBarChart2 },
    { to: "/groups", key: "groups", icon: FiUsers },
    { to: "/students", key: "students", icon: FaGraduationCap },
];

const getLinkClass = ({ isActive }) =>
    isActive ? "sidebar__link sidebar__link--active" : "sidebar__link";

const Sidebar = () => {
    const { logout } = useAuth();
    const { t } = useTranslation();

    return (
        <aside className="sidebar">
            <div className="sidebar__brand">
                <span className="sidebar__logo">
                    <FiCheck />
                </span>
                <span className="sidebar__name">Davomat</span>
            </div>

            <nav className="sidebar__nav">
                {NAV_ITEMS.map(({ to, key, icon: Icon }) => (
                    <NavLink key={to} to={to} className={getLinkClass}>
                        <Icon className="sidebar__icon" />
                        <span className="sidebar__text">
                            {t(`layout.nav.${key}`)}
                        </span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar__footer">
                <button
                    onClick={logout}
                    type="button"
                    className="sidebar__link sidebar__logout"
                >
                    <FiLogOut className="sidebar__icon" />
                    <span className="sidebar__text">
                        {t("layout.nav.logout")}
                    </span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
