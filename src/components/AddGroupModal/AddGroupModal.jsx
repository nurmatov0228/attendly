import { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiPlus, FiX } from "react-icons/fi";
import "./AddGroupModal.scss";

const INITIAL_VALUES = {
    code: "",
    name: "",
    curator: "",
    subjects: "",
};

const AddGroupModal = ({
    isOpen,
    onClose,
    onSubmit,
    existingCodes = [],
    curators = [],
}) => {
    const { t } = useTranslation();
    const listId = useId();

    const codeRef = useRef(null);

    const [values, setValues] = useState(INITIAL_VALUES);
    const [errors, setErrors] = useState({});

    // Modal ochilganda formani tozalash va birinchi maydonga fokus berish
    useEffect(() => {
        if (!isOpen) return undefined;

        setValues(INITIAL_VALUES);
        setErrors({});

        const timer = setTimeout(() => codeRef.current?.focus(), 0);
        return () => clearTimeout(timer);
    }, [isOpen]);

    // Escape bosilganda yopish
    useEffect(() => {
        if (!isOpen) return undefined;

        const handleKey = (event) => {
            if (event.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleKey);
        return () => document.removeEventListener("keydown", handleKey);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleChange = (event) => {
        const { name, value } = event.target;
        setValues((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const validate = () => {
        const next = {};
        const code = values.code.trim().toUpperCase();
        const subjects = Number(values.subjects);

        if (!code) {
            next.code = t("guruhlar.modal.errors.codeRequired");
        } else if (existingCodes.some((item) => item.toUpperCase() === code)) {
            next.code = t("guruhlar.modal.errors.codeExists");
        }

        if (!values.name.trim()) {
            next.name = t("guruhlar.modal.errors.nameRequired");
        }

        if (!values.curator.trim()) {
            next.curator = t("guruhlar.modal.errors.curatorRequired");
        }

        if (!Number.isInteger(subjects) || subjects < 1 || subjects > 20) {
            next.subjects = t("guruhlar.modal.errors.subjectsInvalid");
        }

        return next;
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const next = validate();
        setErrors(next);
        if (Object.keys(next).length > 0) return;

        onSubmit({
            code: values.code.trim().toUpperCase(),
            name: values.name.trim(),
            curator: values.curator.trim(),
            subjects: Number(values.subjects),
        });
    };

    const handleOverlayMouseDown = (event) => {
        if (event.target === event.currentTarget) onClose();
    };

    return (
        <div
            className="group-modal"
            role="presentation"
            onMouseDown={handleOverlayMouseDown}
        >
            <form
                className="group-modal__dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="group-modal-title"
                noValidate
                onSubmit={handleSubmit}
            >
                <header className="group-modal__head">
                    <div className="group-modal__heading">
                        <h2
                            id="group-modal-title"
                            className="group-modal__title"
                        >
                            {t("guruhlar.modal.title")}
                        </h2>
                        <p className="group-modal__subtitle">
                            {t("guruhlar.modal.subtitle")}
                        </p>
                    </div>

                    <button
                        type="button"
                        className="group-modal__close"
                        aria-label={t("guruhlar.modal.close")}
                        onClick={onClose}
                    >
                        <FiX />
                    </button>
                </header>

                <div className="group-modal__body">
                    <label className="group-modal__field">
                        <span className="group-modal__label">
                            {t("guruhlar.modal.code")}
                        </span>
                        <input
                            ref={codeRef}
                            type="text"
                            name="code"
                            className={`group-modal__input ${
                                errors.code ? "group-modal__input--error" : ""
                            }`}
                            value={values.code}
                            placeholder={t("guruhlar.modal.codePlaceholder")}
                            maxLength={10}
                            onChange={handleChange}
                        />
                        {errors.code && (
                            <span className="group-modal__error" role="alert">
                                {errors.code}
                            </span>
                        )}
                    </label>

                    <label className="group-modal__field">
                        <span className="group-modal__label">
                            {t("guruhlar.modal.subjects")}
                        </span>
                        <input
                            type="number"
                            name="subjects"
                            className={`group-modal__input ${
                                errors.subjects
                                    ? "group-modal__input--error"
                                    : ""
                            }`}
                            value={values.subjects}
                            placeholder={t(
                                "guruhlar.modal.subjectsPlaceholder",
                            )}
                            min={1}
                            max={20}
                            onChange={handleChange}
                        />
                        {errors.subjects && (
                            <span className="group-modal__error" role="alert">
                                {errors.subjects}
                            </span>
                        )}
                    </label>

                    <label className="group-modal__field group-modal__field--full">
                        <span className="group-modal__label">
                            {t("guruhlar.modal.name")}
                        </span>
                        <input
                            type="text"
                            name="name"
                            className={`group-modal__input ${
                                errors.name ? "group-modal__input--error" : ""
                            }`}
                            value={values.name}
                            placeholder={t("guruhlar.modal.namePlaceholder")}
                            onChange={handleChange}
                        />
                        {errors.name && (
                            <span className="group-modal__error" role="alert">
                                {errors.name}
                            </span>
                        )}
                    </label>

                    <label className="group-modal__field group-modal__field--full">
                        <span className="group-modal__label">
                            {t("guruhlar.modal.curator")}
                        </span>
                        <input
                            type="text"
                            name="curator"
                            list={listId}
                            className={`group-modal__input ${
                                errors.curator
                                    ? "group-modal__input--error"
                                    : ""
                            }`}
                            value={values.curator}
                            placeholder={t("guruhlar.modal.curatorPlaceholder")}
                            onChange={handleChange}
                        />
                        <datalist id={listId}>
                            {curators.map((name) => (
                                <option key={name} value={name} />
                            ))}
                        </datalist>
                        {errors.curator && (
                            <span className="group-modal__error" role="alert">
                                {errors.curator}
                            </span>
                        )}
                    </label>
                </div>

                <footer className="group-modal__foot">
                    <button
                        type="button"
                        className="group-modal__btn group-modal__btn--ghost"
                        onClick={onClose}
                    >
                        {t("guruhlar.modal.cancel")}
                    </button>
                    <button
                        type="submit"
                        className="group-modal__btn group-modal__btn--primary"
                    >
                        <FiPlus />
                        <span>{t("guruhlar.modal.submit")}</span>
                    </button>
                </footer>
            </form>
        </div>
    );
};

export default AddGroupModal;
