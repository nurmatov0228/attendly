import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
    FiChevronDown,
    FiChevronLeft,
    FiChevronRight,
    FiEdit2,
    FiPlus,
    FiSearch,
    FiTrash2,
    FiUsers,
} from "react-icons/fi";
import "./Students.scss";
import PageHeader from "../../components/PageHeader/PageHeader";

const PAGE_SIZE = 10;
const AVATAR_TONES = ["blue", "indigo", "green", "pink", "amber"];

// TODO: shu yerni backend (axios) so'roviga almashtiring
const BASE_STUDENTS = [
    {
        id: 1,
        name: "Sherzod Abdullayev",
        group: "FD-21",
        phone: "+998 90 123 45 67",
        attendance: 100,
    },
    {
        id: 2,
        name: "Sardor Aliyev",
        group: "FD-21",
        phone: "+998 91 234 56 78",
        attendance: 91,
    },
    {
        id: 3,
        name: "Jasur Karimov",
        group: "FD-21",
        phone: "+998 93 345 67 89",
        attendance: 73,
    },
    {
        id: 4,
        name: "Madina Yusupova",
        group: "FD-21",
        phone: "+998 94 456 78 90",
        attendance: 82,
    },
    {
        id: 5,
        name: "Dilnoza Rahimova",
        group: "FD-21",
        phone: "+998 97 567 89 01",
        attendance: 86,
    },
    {
        id: 6,
        name: "Otabek Ergashev",
        group: "FD-21",
        phone: "+998 99 678 90 12",
        attendance: 82,
    },
    {
        id: 7,
        name: "Malika Nazarova",
        group: "FD-21",
        phone: "+998 88 789 01 23",
        attendance: 95,
    },
    {
        id: 8,
        name: "Bobur Toshmatov",
        group: "FD-21",
        phone: "+998 95 890 12 34",
        attendance: 95,
    },
    {
        id: 9,
        name: "Aziz Qodirov",
        group: "FD-21",
        phone: "+998 90 901 23 45",
        attendance: 86,
    },
    {
        id: 10,
        name: "Zarina Ismoilova",
        group: "FD-21",
        phone: "+998 91 012 34 56",
        attendance: 100,
    },
];

const GROUP_CODES = [
    "FD-21",
    "FD-22",
    "FD-23",
    "BD-11",
    "BD-12",
    "KB-31",
    "DS-41",
    "DS-42",
];
const OPERATORS = ["90", "91", "93", "94", "95", "97", "99", "88", "33", "77"];
const MALE_FIRST = [
    "Aziz",
    "Bobur",
    "Jasur",
    "Otabek",
    "Sardor",
    "Sherzod",
    "Timur",
    "Dilshod",
    "Akmal",
    "Javohir",
];
const FEMALE_FIRST = [
    "Madina",
    "Dilnoza",
    "Malika",
    "Zarina",
    "Nigora",
    "Sevara",
    "Shahzoda",
    "Kamola",
    "Aziza",
    "Laylo",
];
const LAST_NAMES = [
    "Abdullayev",
    "Aliyev",
    "Karimov",
    "Ergashev",
    "Toshmatov",
    "Qodirov",
    "Rahimov",
    "Nazarov",
    "Yusupov",
    "Ismoilov",
];

// Demo uchun: jami 248 ta talaba hosil qilinadi
const buildStudent = (index) => {
    const isFemale = index % 2 === 1;
    const firstNames = isFemale ? FEMALE_FIRST : MALE_FIRST;
    const first = firstNames[index % firstNames.length];
    const last =
        LAST_NAMES[(index * 3 + 1) % LAST_NAMES.length] + (isFemale ? "a" : "");

    return {
        id: index + 11,
        name: `${first} ${last}`,
        group: GROUP_CODES[index % GROUP_CODES.length],
        phone: `+998 ${OPERATORS[index % OPERATORS.length]} ${100 + ((index * 37) % 900)} ${10 + ((index * 13) % 90)} ${10 + ((index * 29) % 90)}`,
        attendance: 60 + ((index * 7) % 41),
    };
};

const MOCK_STUDENTS = [
    ...BASE_STUDENTS,
    ...Array.from({ length: 238 }, (_, index) => buildStudent(index)),
];

const getTone = (percent) => {
    if (percent >= 90) return "good";
    if (percent >= 80) return "warn";
    return "bad";
};

const getInitials = (name) =>
    name
        .split(" ")
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();

const normalizePhone = (value) => value.replace(/[\s+]/g, "");

const Students = () => {
    const { t } = useTranslation();

    const searchRef = useRef(null);

    const [students, setStudents] = useState(MOCK_STUDENTS);
    const [query, setQuery] = useState("");
    const [group, setGroup] = useState("all");
    const [page, setPage] = useState(1);

    const groupCodes = useMemo(
        () => [...new Set(students.map((student) => student.group))].sort(),
        [students],
    );

    const filtered = useMemo(() => {
        const value = query.trim().toLowerCase();
        const digits = normalizePhone(value);

        return students.filter((student) => {
            if (group !== "all" && student.group !== group) return false;
            if (!value) return true;

            return (
                student.name.toLowerCase().includes(value) ||
                normalizePhone(student.phone).includes(digits)
            );
        });
    }, [students, query, group]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const currentPage = Math.min(page, totalPages);
    const start = (currentPage - 1) * PAGE_SIZE;
    const visible = filtered.slice(start, start + PAGE_SIZE);
    const from = filtered.length === 0 ? 0 : start + 1;
    const to = start + visible.length;

    const handleQuery = (event) => {
        setQuery(event.target.value);
        setPage(1);
    };

    const handleGroup = (event) => {
        setGroup(event.target.value);
        setPage(1);
    };

    const handleReset = () => {
        setQuery("");
        setGroup("all");
        setPage(1);
        searchRef.current?.focus();
    };

    const handleAdd = () => {
        // TODO: "Talaba qo'shish" modalini shu yerda oching
    };

    const handleEdit = () => {
        // TODO: tahrirlash modalini shu yerda oching
    };

    const handleDelete = (id) => {
        // TODO: o'chirishdan oldin tasdiqlash modali va backend so'rovi
        setStudents((prev) => prev.filter((student) => student.id !== id));
    };

    return (
        <section className="talabalar">
            <PageHeader
                className="talabalar__head"
                title={t("talabalar.title")}
                subtitle={t("talabalar.subtitle", { count: students.length })}
            />

            <div className="talabalar__toolbar">
                <label className="talabalar__search">
                    <FiSearch className="talabalar__search-icon" />
                    <input
                        ref={searchRef}
                        type="text"
                        className="talabalar__search-input"
                        value={query}
                        placeholder={t("talabalar.search")}
                        onChange={handleQuery}
                    />
                </label>

                <label className="talabalar__select">
                    <select
                        className="talabalar__select-input"
                        value={group}
                        aria-label={t("talabalar.groupFilter")}
                        onChange={handleGroup}
                    >
                        <option value="all">{t("talabalar.allGroups")}</option>
                        {groupCodes.map((code) => (
                            <option key={code} value={code}>
                                {code}
                            </option>
                        ))}
                    </select>
                    <FiChevronDown className="talabalar__select-icon" />
                </label>

                <button
                    type="button"
                    className="talabalar__add"
                    onClick={handleAdd}
                >
                    <FiPlus />
                    <span>{t("talabalar.add")}</span>
                </button>
            </div>

            <div className="talabalar__card">
                {filtered.length === 0 ? (
                    <div className="talabalar__empty">
                        <FiUsers className="talabalar__empty-icon" />
                        <p className="talabalar__empty-text">
                            {t("talabalar.empty")}
                        </p>
                        <p className="talabalar__empty-hint">
                            {t("talabalar.emptyHint")}
                        </p>
                        <button
                            type="button"
                            className="talabalar__reset"
                            onClick={handleReset}
                        >
                            {t("talabalar.clear")}
                        </button>
                    </div>
                ) : (
                    <>
                        <div
                            className="talabalar__table"
                            role="table"
                            aria-label={t("talabalar.title")}
                        >
                            <div className="talabalar__thead" role="row">
                                <span
                                    className="talabalar__th"
                                    role="columnheader"
                                >
                                    {t("talabalar.columns.student")}
                                </span>
                                <span
                                    className="talabalar__th"
                                    role="columnheader"
                                >
                                    {t("talabalar.columns.group")}
                                </span>
                                <span
                                    className="talabalar__th"
                                    role="columnheader"
                                >
                                    {t("talabalar.columns.phone")}
                                </span>
                                <span
                                    className="talabalar__th"
                                    role="columnheader"
                                >
                                    {t("talabalar.columns.attendance")}
                                </span>
                                <span
                                    className="talabalar__th"
                                    role="columnheader"
                                >
                                    {t("talabalar.columns.status")}
                                </span>
                                <span
                                    className="talabalar__th talabalar__th--right"
                                    role="columnheader"
                                >
                                    {t("talabalar.columns.actions")}
                                </span>
                            </div>

                            <div className="talabalar__tbody">
                                {visible.map((student) => {
                                    const tone = getTone(student.attendance);
                                    const avatarTone =
                                        AVATAR_TONES[
                                            (student.id - 1) %
                                                AVATAR_TONES.length
                                        ];
                                    const isRisk = student.attendance < 75;

                                    return (
                                        <div
                                            key={student.id}
                                            className="talabalar__row"
                                            role="row"
                                        >
                                            <div
                                                className="talabalar__cell talabalar__cell--student"
                                                role="cell"
                                            >
                                                <span
                                                    className={`talabalar__avatar talabalar__avatar--${avatarTone}`}
                                                    aria-hidden="true"
                                                >
                                                    {getInitials(student.name)}
                                                </span>
                                                <span className="talabalar__name">
                                                    {student.name}
                                                </span>
                                            </div>

                                            <div
                                                className="talabalar__cell talabalar__cell--group"
                                                role="cell"
                                            >
                                                <span className="talabalar__label">
                                                    {t(
                                                        "talabalar.columns.group",
                                                    )}
                                                </span>
                                                <span className="talabalar__value">
                                                    {student.group}
                                                </span>
                                            </div>

                                            <div
                                                className="talabalar__cell talabalar__cell--phone"
                                                role="cell"
                                            >
                                                <span className="talabalar__label">
                                                    {t(
                                                        "talabalar.columns.phone",
                                                    )}
                                                </span>
                                                <span className="talabalar__value">
                                                    {student.phone}
                                                </span>
                                            </div>

                                            <div
                                                className="talabalar__cell talabalar__cell--rate"
                                                role="cell"
                                            >
                                                <span className="talabalar__label">
                                                    {t(
                                                        "talabalar.columns.attendance",
                                                    )}
                                                </span>
                                                <div className="talabalar__rate">
                                                    <progress
                                                        className={`talabalar__progress talabalar__progress--${tone}`}
                                                        value={
                                                            student.attendance
                                                        }
                                                        max={100}
                                                    />
                                                    <span
                                                        className={`talabalar__percent talabalar__percent--${tone}`}
                                                    >
                                                        {student.attendance}%
                                                    </span>
                                                </div>
                                            </div>

                                            <div
                                                className="talabalar__cell talabalar__cell--status"
                                                role="cell"
                                            >
                                                <span className="talabalar__label">
                                                    {t(
                                                        "talabalar.columns.status",
                                                    )}
                                                </span>
                                                <span
                                                    className={`talabalar__badge talabalar__badge--${
                                                        isRisk
                                                            ? "risk"
                                                            : "active"
                                                    }`}
                                                >
                                                    {t(
                                                        isRisk
                                                            ? "talabalar.status.risk"
                                                            : "talabalar.status.active",
                                                    )}
                                                </span>
                                            </div>

                                            <div
                                                className="talabalar__cell talabalar__cell--actions"
                                                role="cell"
                                            >
                                                <button
                                                    type="button"
                                                    className="talabalar__action"
                                                    aria-label={t(
                                                        "talabalar.actions.edit",
                                                    )}
                                                    onClick={handleEdit}
                                                >
                                                    <FiEdit2 />
                                                </button>
                                                <button
                                                    type="button"
                                                    className="talabalar__action talabalar__action--danger"
                                                    aria-label={t(
                                                        "talabalar.actions.delete",
                                                    )}
                                                    onClick={() =>
                                                        handleDelete(student.id)
                                                    }
                                                >
                                                    <FiTrash2 />
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <footer className="talabalar__foot">
                            <p className="talabalar__range">
                                {t("talabalar.range", {
                                    from,
                                    to,
                                    total: filtered.length,
                                })}
                            </p>

                            <div className="talabalar__pager">
                                <button
                                    type="button"
                                    className="talabalar__pager-btn"
                                    aria-label={t("talabalar.pagination.prev")}
                                    disabled={currentPage === 1}
                                    onClick={() => setPage(currentPage - 1)}
                                >
                                    <FiChevronLeft />
                                </button>
                                <button
                                    type="button"
                                    className="talabalar__pager-btn"
                                    aria-label={t("talabalar.pagination.next")}
                                    disabled={currentPage === totalPages}
                                    onClick={() => setPage(currentPage + 1)}
                                >
                                    <FiChevronRight />
                                </button>
                            </div>
                        </footer>
                    </>
                )}
            </div>
        </section>
    );
};

export default Students;
