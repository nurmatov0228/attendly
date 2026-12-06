import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiCheck, FiEye, FiEyeOff } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import "./Login.scss";

const students = [
    { id: 1, name: "Jasur Karimov", initials: "JK", status: "absent" },
    { id: 2, name: "Madina Yusupova", initials: "MY", status: "present" },
    { id: 3, name: "Sardor Aliyev", initials: "SA", status: "late" },
    { id: 4, name: "Dilnoza Rahimova", initials: "DR", status: "present" },
];

const Login = () => {
    const { t } = useTranslation();
    const { login } = useAuth();

    const loginRef = useRef(null);
    const passwordRef = useRef(null);

    const [form, setForm] = useState({ login: "", password: "" });
    const [remember, setRemember] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loginRef.current?.focus();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (error) setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.login.trim()) {
            setError(t("login.errors.loginRequired"));
            loginRef.current?.focus();
            return;
        }

        if (!form.password) {
            setError(t("login.errors.passwordRequired"));
            passwordRef.current?.focus();
            return;
        }

        setError("");
        setLoading(true);

        try {
            // Muvaffaqiyatli bo'lsa PublicRoute o'zi "/" ga yo'naltiradi
            await login({
                login: form.login.trim(),
                password: form.password,
                remember,
            });
        } catch (err) {
            const status = err?.response?.status;

            if (status === 400 || status === 401) {
                setError(t("login.errors.invalid"));
            } else if (!err?.response) {
                setError(t("login.errors.network"));
            } else {
                setError(t("login.errors.server"));
            }

            setLoading(false);
            passwordRef.current?.focus();
        }
    };

    return (
        <div className="login">
            <span className="login__circle login__circle--bottom" />

            {/* Chap tomon: forma */}
            <section className="login__left">
                <div className="login__brand">
                    <span className="login__brand-icon">
                        <FiCheck />
                    </span>
                    <span className="login__brand-name">
                        {t("login.brand")}
                    </span>
                </div>

                <div className="login__form-wrap">
                    <h1 className="login__title">{t("login.title")}</h1>
                    <p className="login__subtitle">{t("login.subtitle")}</p>

                    <form
                        className="login__form"
                        onSubmit={handleSubmit}
                        noValidate
                    >
                        <div className="login__field">
                            <label className="login__label" htmlFor="login">
                                {t("login.loginLabel")}
                            </label>
                            <input
                                ref={loginRef}
                                id="login"
                                name="login"
                                type="text"
                                className="login__input"
                                placeholder={t("login.loginPlaceholder")}
                                value={form.login}
                                onChange={handleChange}
                                autoComplete="username"
                            />
                        </div>

                        <div className="login__field">
                            <label className="login__label" htmlFor="password">
                                {t("login.passwordLabel")}
                            </label>
                            <div className="login__input-wrap">
                                <input
                                    ref={passwordRef}
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    className="login__input login__input--password"
                                    placeholder="••••••••"
                                    value={form.password}
                                    onChange={handleChange}
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    className="login__eye"
                                    onClick={() =>
                                        setShowPassword((prev) => !prev)
                                    }
                                    aria-label={
                                        showPassword
                                            ? t("login.hidePassword")
                                            : t("login.showPassword")
                                    }
                                >
                                    {showPassword ? <FiEyeOff /> : <FiEye />}
                                </button>
                            </div>
                        </div>

                        <div className="login__options">
                            <label className="login__checkbox">
                                <input
                                    type="checkbox"
                                    className="login__checkbox-input"
                                    checked={remember}
                                    onChange={(e) =>
                                        setRemember(e.target.checked)
                                    }
                                />
                                <span className="login__checkbox-box">
                                    <FiCheck />
                                </span>
                                <span className="login__checkbox-text">
                                    {t("login.remember")}
                                </span>
                            </label>

                            <button type="button" className="login__forgot">
                                {t("login.forgot")}
                            </button>
                        </div>

                        {error && (
                            <p className="login__error" role="alert">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="login__submit"
                            disabled={loading}
                        >
                            {loading ? t("login.loading") : t("login.submit")}
                        </button>
                    </form>
                </div>

                <p className="login__footer">{t("login.help")}</p>
            </section>

            {/* O'ng tomon: reklama bloki */}
            <section className="login__right">
                <span className="login__circle login__circle--top" />

                <div className="login__promo">
                    <h2 className="login__promo-title">
                        {t("login.promo.title")}
                    </h2>
                    <p className="login__promo-text">{t("login.promo.text")}</p>

                    <div className="login__card" aria-hidden="true">
                        <div className="login__card-head">
                            <h3 className="login__card-title">
                                {t("login.preview.group", { name: "FD-21" })}
                            </h3>
                            <p className="login__card-lesson">
                                {t("login.preview.lesson")}
                            </p>
                        </div>

                        <ul className="login__list">
                            {students.map((student) => (
                                <li key={student.id} className="login__student">
                                    <span className="login__avatar">
                                        {student.initials}
                                    </span>
                                    <span className="login__student-name">
                                        {student.name}
                                    </span>
                                    <span
                                        className={`login__badge login__badge--${student.status}`}
                                    >
                                        {t(`login.status.${student.status}`)}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <div className="login__card-foot">
                            <span className="login__btn login__btn--outline">
                                {t("login.preview.allPresent")}
                            </span>
                            <span className="login__btn login__btn--primary">
                                {t("login.preview.save")}
                            </span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Login;
