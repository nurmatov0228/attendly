import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
    FiBook,
    FiEdit2,
    FiMoreHorizontal,
    FiPlus,
    FiSearch,
    FiTrash2,
    FiUser,
} from "react-icons/fi";
import "./Groups.scss";
import PageHeader from "../../components/PageHeader/PageHeader";
import AddGroupModal from "../../components/AddGroupModal/AddGroupModal";

// TODO: shu yerni backend (axios) so'roviga almashtiring
const MOCK_GROUPS = [
    {
        id: 1,
        code: "FD-21",
        name: "Frontend dasturlash",
        students: 26,
        subjects: 5,
        curator: "Aziza Karimova",
        average: 92,
    },
    {
        id: 2,
        code: "FD-22",
        name: "Backend dasturlash",
        students: 25,
        subjects: 5,
        curator: "Rustam Qosimov",
        average: 88,
    },
    {
        id: 3,
        code: "FD-23",
        name: "Mobil dasturlash",
        students: 30,
        subjects: 4,
        curator: "Aziza Karimova",
        average: 85,
    },
    {
        id: 4,
        code: "BD-11",
        name: "Ma'lumotlar tahlili",
        students: 34,
        subjects: 6,
        curator: "Nodira Ahmedova",
        average: 94,
    },
    {
        id: 5,
        code: "BD-12",
        name: "Sun'iy intellekt",
        students: 31,
        subjects: 5,
        curator: "Nodira Ahmedova",
        average: 90,
    },
    {
        id: 6,
        code: "KB-31",
        name: "Kiberxavfsizlik",
        students: 33,
        subjects: 5,
        curator: "Rustam Qosimov",
        average: 79,
    },
    {
        id: 7,
        code: "DS-41",
        name: "Grafik dizayn",
        students: 35,
        subjects: 4,
        curator: "Laylo Sodiqova",
        average: 96,
    },
    {
        id: 8,
        code: "DS-42",
        name: "UX/UI dizayn",
        students: 34,
        subjects: 4,
        curator: "Laylo Sodiqova",
        average: 87,
    },
];

const getTone = (percent) => {
    if (percent >= 90) return "good";
    if (percent >= 80) return "warn";
    return "bad";
};

const Groups = () => {
    const { t } = useTranslation();

    const menuRef = useRef(null);

    const [groups, setGroups] = useState(MOCK_GROUPS);
    const [query, setQuery] = useState("");
    const [openMenuId, setOpenMenuId] = useState(null);
    const [isAddOpen, setIsAddOpen] = useState(false);

    // Menyu tashqarisiga bosilganda yoki Escape bosilganda yopish
    useEffect(() => {
        if (openMenuId === null) return undefined;

        const handleClick = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setOpenMenuId(null);
            }
        };
        const handleKey = (event) => {
            if (event.key === "Escape") setOpenMenuId(null);
        };

        document.addEventListener("mousedown", handleClick);
        document.addEventListener("keydown", handleKey);
        return () => {
            document.removeEventListener("mousedown", handleClick);
            document.removeEventListener("keydown", handleKey);
        };
    }, [openMenuId]);

    const totalStudents = useMemo(
        () => groups.reduce((sum, group) => sum + group.students, 0),
        [groups],
    );

    const existingCodes = useMemo(
        () => groups.map((group) => group.code),
        [groups],
    );

    const curators = useMemo(
        () => [...new Set(groups.map((group) => group.curator))],
        [groups],
    );

    const filtered = useMemo(() => {
        const value = query.trim().toLowerCase();
        if (!value) return groups;
        return groups.filter((group) =>
            [group.code, group.name, group.curator].some((field) =>
                field.toLowerCase().includes(value),
            ),
        );
    }, [groups, query]);

    const handleAdd = () => {
        setOpenMenuId(null);
        setIsAddOpen(true);
    };

    const handleCloseAdd = () => setIsAddOpen(false);

    const handleCreate = (values) => {
        // TODO: shu yerni backend (axios.post) so'roviga almashtiring
        const newGroup = {
            id: Date.now(),
            ...values,
            students: 0,
            average: 0,
        };

        setGroups((prev) => [newGroup, ...prev]);
        setQuery("");
        setIsAddOpen(false);
    };

    const handleEdit = () => {
        setOpenMenuId(null);
        // TODO: tahrirlash modalini shu yerda oching
    };

    const handleDelete = (id) => {
        setOpenMenuId(null);
        // TODO: o'chirishdan oldin tasdiqlash modali va backend so'rovi
        setGroups((prev) => prev.filter((group) => group.id !== id));
    };

    return (
        <section className="guruhlar">
            <PageHeader
                className="guruhlar__head"
                title={t("guruhlar.title")}
                subtitle={t("guruhlar.subtitle", {
                    groups: groups.length,
                    students: totalStudents,
                })}
            />

            <div className="guruhlar__toolbar">
                <label className="guruhlar__search">
                    <FiSearch className="guruhlar__search-icon" />
                    <input
                        type="text"
                        className="guruhlar__search-input"
                        value={query}
                        placeholder={t("guruhlar.search")}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                </label>

                <button
                    type="button"
                    className="guruhlar__add"
                    onClick={handleAdd}
                >
                    <FiPlus />
                    <span>{t("guruhlar.add")}</span>
                </button>
            </div>

            {filtered.length === 0 ? (
                <div className="guruhlar__empty">
                    <FiSearch className="guruhlar__empty-icon" />
                    <p className="guruhlar__empty-text">
                        {t("guruhlar.empty")}
                    </p>
                </div>
            ) : (
                <div className="guruhlar__grid">
                    {filtered.map((group) => {
                        const tone = getTone(group.average);
                        const isOpen = openMenuId === group.id;

                        return (
                            <article key={group.id} className="guruhlar__card">
                                <header className="guruhlar__card-head">
                                    <div className="guruhlar__card-info">
                                        <h2 className="guruhlar__code">
                                            {group.code}
                                        </h2>
                                        <p className="guruhlar__name">
                                            {group.name}
                                        </p>
                                    </div>

                                    <div
                                        className="guruhlar__menu"
                                        ref={isOpen ? menuRef : null}
                                    >
                                        <button
                                            type="button"
                                            className="guruhlar__dots"
                                            aria-haspopup="menu"
                                            aria-expanded={isOpen}
                                            aria-label={t("guruhlar.menu.open")}
                                            onClick={() =>
                                                setOpenMenuId(
                                                    isOpen ? null : group.id,
                                                )
                                            }
                                        >
                                            <FiMoreHorizontal />
                                        </button>

                                        {isOpen && (
                                            <ul
                                                className="guruhlar__dropdown"
                                                role="menu"
                                            >
                                                <li>
                                                    <button
                                                        type="button"
                                                        className="guruhlar__dropdown-item"
                                                        role="menuitem"
                                                        onClick={handleEdit}
                                                    >
                                                        <FiEdit2 />
                                                        <span>
                                                            {t(
                                                                "guruhlar.menu.edit",
                                                            )}
                                                        </span>
                                                    </button>
                                                </li>
                                                <li>
                                                    <button
                                                        type="button"
                                                        className="guruhlar__dropdown-item guruhlar__dropdown-item--danger"
                                                        role="menuitem"
                                                        onClick={() =>
                                                            handleDelete(
                                                                group.id,
                                                            )
                                                        }
                                                    >
                                                        <FiTrash2 />
                                                        <span>
                                                            {t(
                                                                "guruhlar.menu.delete",
                                                            )}
                                                        </span>
                                                    </button>
                                                </li>
                                            </ul>
                                        )}
                                    </div>
                                </header>

                                <div className="guruhlar__card-body">
                                    <div className="guruhlar__meta">
                                        <span className="guruhlar__meta-item">
                                            <FiUser />
                                            {t("guruhlar.students", {
                                                count: group.students,
                                            })}
                                        </span>
                                        <span className="guruhlar__meta-item">
                                            <FiBook />
                                            {t("guruhlar.subjects", {
                                                count: group.subjects,
                                            })}
                                        </span>
                                    </div>

                                    <p className="guruhlar__curator">
                                        {t("guruhlar.curator", {
                                            name: group.curator,
                                        })}
                                    </p>

                                    <div className="guruhlar__rate">
                                        <div className="guruhlar__rate-head">
                                            <span className="guruhlar__rate-label">
                                                {t("guruhlar.average")}
                                            </span>
                                            <span
                                                className={`guruhlar__percent guruhlar__percent--${tone}`}
                                            >
                                                {group.average}%
                                            </span>
                                        </div>
                                        <progress
                                            className={`guruhlar__progress guruhlar__progress--${tone}`}
                                            value={group.average}
                                            max={100}
                                        />
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}

            <AddGroupModal
                isOpen={isAddOpen}
                onClose={handleCloseAdd}
                onSubmit={handleCreate}
                existingCodes={existingCodes}
                curators={curators}
            />
        </section>
    );
};

export default Groups;