import { useTranslation } from "react-i18next";
import "./LanguageSwitcher.scss";

const LANGUAGES = [
    { code: "uz", label: "UZ" },
    { code: "en", label: "EN" },
    { code: "ru", label: "RU" },
];

const LanguageSwitcher = () => {
    const { i18n, t } = useTranslation();
    const current = (i18n.resolvedLanguage || i18n.language || "uz").slice(
        0,
        2,
    );

    const handleChange = (code) => {
        i18n.changeLanguage(code);
        localStorage.setItem("i18nextLng", code); // sahifa yangilansa ham saqlanadi
    };

    return (
        <div className="lang" role="group" aria-label={t("layout.language")}>
            {LANGUAGES.map(({ code, label }) => (
                <button
                    key={code}
                    type="button"
                    className={`lang__btn${current === code ? " lang__btn--active" : ""}`}
                    aria-pressed={current === code}
                    onClick={() => handleChange(code)}
                >
                    {label}
                </button>
            ))}
        </div>
    );
};

export default LanguageSwitcher;
