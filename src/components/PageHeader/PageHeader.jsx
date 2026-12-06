import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiBell, FiInbox } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import "./PageHeader.scss";

const getInitials = (name = "") =>
    name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

const PageHeader = ({ title, subtitle }) => {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const notifyRef = useRef(null);

    // Hozircha bildirishnomalar yo'q, backend ulanganda shu yerga keladi
    const notifications = [];

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                notifyRef.current &&
                !notifyRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleOutsideClick);
        return () =>
            document.removeEventListener("mousedown", handleOutsideClick);
    }, []);

    return (
        <header className="page-header">
            <div className="page-header__heading">
                <h1 className="page-header__title">{title}</h1>
                {subtitle && (
                    <p className="page-header__subtitle">{subtitle}</p>
                )}
            </div>

            <div className="page-header__profile">
                <LanguageSwitcher />

                <div className="page-header__notify" ref={notifyRef}>
                    <button
                        type="button"
                        className="page-header__bell"
                        aria-label={t("layout.notifications")}
                        onClick={() => setIsOpen((prev) => !prev)}
                    >
                        <FiBell />
                    </button>

                    {isOpen && (
                        <div className="page-header__panel">
                            <p className="page-header__panel-title">
                                {t("layout.notifications")}
                            </p>
                            {notifications.length === 0 ? (
                                <div className="page-header__empty">
                                    <FiInbox className="page-header__empty-icon" />
                                    <p>{t("layout.noNotifications")}</p>
                                </div>
                            ) : (
                                <ul className="page-header__list">
                                    {notifications.map((item) => (
                                        <li key={item.id}>{item.text}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}
                </div>

                <span className="page-header__avatar">
                    {getInitials(user?.name)}
                </span>
                <div className="page-header__user">
                    <span className="page-header__user-name">{user?.name}</span>
                    <span className="page-header__user-role">
                        {t(`layout.roles.${user?.role ?? "teacher"}`)}
                    </span>
                </div>
            </div>
        </header>
    );
};

export default PageHeader;
