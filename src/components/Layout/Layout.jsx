import { useRef } from "react";
import { Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiCheckSquare } from "react-icons/fi";
import "./Layout.scss";

const languages = ["uz", "en", "ru"];

const Layout = () => {
    const { t, i18n } = useTranslation();
    const layoutRef = useRef(null);

    return (
        <div className="layout" ref={layoutRef}>
            <header className="layout__header">
                <div className="layout__logo">
                    <FiCheckSquare className="layout__logo-icon" />
                    <div className="layout__logo-text">
                        <h1 className="layout__title">{t("layout.title")}</h1>
                        <p className="layout__subtitle">
                            {t("layout.subtitle")}
                        </p>
                    </div>
                </div>

                <div className="layout__langs">
                    {languages.map((lng) => (
                        <button
                            key={lng}
                            type="button"
                            className={`layout__lang ${
                                i18n.language === lng
                                    ? "layout__lang--active"
                                    : ""
                            }`}
                            onClick={() => i18n.changeLanguage(lng)}
                        >
                            {lng.toUpperCase()}
                        </button>
                    ))}
                </div>
            </header>

            <main className="layout__main">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
