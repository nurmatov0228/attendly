import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
    FiCalendar,
    FiChevronDown,
    FiChevronLeft,
    FiChevronRight,
    FiDownload,
    FiSearch,
} from "react-icons/fi";
import "./Report.scss";
import PageHeader from "../../components/PageHeader/PageHeader";

const PAGE_SIZE = 10;

const GROUPS = ["FD-21", "FD-22", "BD-11"];
const SUBJECTS = ["Matematika", "Ingliz tili", "Dasturlash"];
const AVATAR_TONES = ["blue", "indigo", "green", "pink", "amber"];

// Ustunlar konfiguratsiyasi (sarlavha va qatorlar shu yerdan chiziladi)
const COLUMNS = [
    { key: "total", tone: "muted", optional: true },
    { key: "came", tone: "good" },
    { key: "absent", tone: "bad", secondary: true },
    { key: "late", tone: "warn", secondary: true },
    { key: "excused", tone: "info", optional: true },
];

// TODO: shu yerni backend (axios) so'roviga almashtiring
const MOCK_STUDENTS = [
    {
        id: 1,
        name: "Sherzod Abdullayev",
        total: 22,
        came: 22,
        absent: 0,
        late: 0,
        excused: 0,
        percent: 100,
    },
    {
        id: 2,
        name: "Sardor Aliyev",
        total: 22,
        came: 19,
        absent: 1,
        late: 1,
        excused: 1,
        percent: 91,
    },
    {
        id: 3,
        name: "Jasur Karimov",
        total: 22,
        came: 15,
        absent: 5,
        late: 1,
        excused: 1,
        percent: 73,
    },
    {
        id: 4,
        name: "Madina Yusupova",
        total: 22,
        came: 16,
        absent: 3,
        late: 2,
        excused: 1,
        percent: 82,
    },
    {
        id: 5,
        name: "Dilnoza Rahimova",
        total: 22,
        came: 18,
        absent: 2,
        late: 1,
        excused: 1,
        percent: 86,
    },
    {
        id: 6,
        name: "Otabek Ergashev",
        total: 22,
        came: 16,
        absent: 4,
        late: 2,
        excused: 0,
        percent: 82,
    },
    {
        id: 7,
        name: "Malika Nazarova",
        total: 22,
        came: 20,
        absent: 0,
        late: 1,
        excused: 1,
        percent: 95,
    },
    {
        id: 8,
        name: "Bobur Toshmatov",
        total: 22,
        came: 18,
        absent: 1,
        late: 3,
        excused: 0,
        percent: 95,
    },
    {
        id: 9,
        name: "Aziz Qodirov",
        total: 22,
        came: 19,
        absent: 1,
        late: 0,
        excused: 2,
        percent: 86,
    },
    {
        id: 10,
        name: "Zarina Ismoilova",
        total: 22,
        came: 22,
        absent: 0,
        late: 0,
        excused: 0,
        percent: 100,
    },
    {
        id: 11,
        name: "Nodira Karimova",
        total: 22,
        came: 17,
        absent: 3,
        late: 1,
        excused: 1,
        percent: 77,
    },
    {
        id: 12,
        name: "Jahongir Sobirov",
        total: 22,
        came: 20,
        absent: 1,
        late: 0,
        excused: 1,
        percent: 91,
    },
];

const getInitials = (name) =>
    name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

const getPercentTone = (percent) => {
    if (percent >= 90) return "good";
    if (percent >= 75) return "warn";
    return "bad";
};

const formatDate = (iso) => {
    if (!iso) return "";
    const [year, month, day] = iso.split("-");
    return `${day}.${month}.${year}`;
};

const openPicker = (ref) => {
    const el = ref.current;
    if (!el) return;
    if (typeof el.showPicker === "function") el.showPicker();
    else el.focus();
};

const cellClass = (col, extra = "") =>
    [
        "hisobot__cell",
        "hisobot__cell--center",
        col.optional && "hisobot__cell--optional",
        col.secondary && "hisobot__cell--secondary",
        extra,
    ]
        .filter(Boolean)
        .join(" ");

const Report = () => {
    const { t } = useTranslation();

    const fromRef = useRef(null);
    const toRef = useRef(null);

    const [group, setGroup] = useState(GROUPS[0]);
    const [subject, setSubject] = useState("all");
    const [from, setFrom] = useState("2026-11-01");
    const [to, setTo] = useState("2026-11-26");
    const [page, setPage] = useState(1);

    const students = MOCK_STUDENTS;

    const stats = useMemo(() => {
        if (!students.length) return { average: 0, lessons: 0, atRisk: 0 };
        const sum = students.reduce((acc, s) => acc + s.percent, 0);
        return {
            average: Math.round(sum / students.length),
            lessons: Math.max(...students.map((s) => s.total)),
            atRisk: students.filter((s) => s.percent < 75).length,
        };
    }, [students]);

    const monthName = useMemo(() => {
        const months = t("hisobot.months", { returnObjects: true });
        const index = new Date(to).getMonth();
        return Array.isArray(months) && !Number.isNaN(index)
            ? months[index]
            : "";
    }, [to, t]);

    const totalPages = Math.max(1, Math.ceil(students.length / PAGE_SIZE));
    const pageItems = students.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const rangeFrom = students.length ? (page - 1) * PAGE_SIZE + 1 : 0;
    const rangeTo = Math.min(page * PAGE_SIZE, students.length);

    const handleFilter = (setter) => (event) => {
        setter(event.target.value);
        setPage(1);
    };

    const handleExport = () => {
        const header = [
            t("hisobot.table.student"),
            ...COLUMNS.map((col) => t(`hisobot.table.${col.key}`)),
            t("hisobot.table.attendance"),
        ];
        const rows = students.map((s) => [
            s.name,
            ...COLUMNS.map((col) => s[col.key]),
            `${s.percent}%`,
        ]);
        const csv = `\uFEFF${[header, ...rows].map((row) => row.join(";")).join("\n")}`;
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `hisobot_${group}_${from}_${to}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <section className="hisobot">
            <PageHeader
                className="hisobot__head"
                title={t("hisobot.title")}
                subtitle={t("hisobot.subtitle")}
            />
            {/* Filtrlar */}
            <div className="hisobot__card hisobot__filters">
                <div className="hisobot__field">
                    <label className="hisobot__label" htmlFor="hisobot-group">
                        {t("hisobot.filters.group")}
                    </label>
                    <div className="hisobot__control">
                        <select
                            id="hisobot-group"
                            className="hisobot__select"
                            value={group}
                            onChange={handleFilter(setGroup)}
                        >
                            {GROUPS.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                        <FiChevronDown className="hisobot__select-icon" />
                    </div>
                </div>

                <div className="hisobot__field">
                    <label className="hisobot__label" htmlFor="hisobot-subject">
                        {t("hisobot.filters.subject")}
                    </label>
                    <div className="hisobot__control">
                        <select
                            id="hisobot-subject"
                            className="hisobot__select"
                            value={subject}
                            onChange={handleFilter(setSubject)}
                        >
                            <option value="all">
                                {t("hisobot.filters.allSubjects")}
                            </option>
                            {SUBJECTS.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                        <FiChevronDown className="hisobot__select-icon" />
                    </div>
                </div>

                <div className="hisobot__field">
                    <span className="hisobot__label">
                        {t("hisobot.filters.from")}
                    </span>
                    <div className="hisobot__control">
                        <button
                            type="button"
                            className="hisobot__date"
                            onClick={() => openPicker(fromRef)}
                        >
                            <span>{formatDate(from)}</span>
                            <FiCalendar />
                        </button>
                        <input
                            ref={fromRef}
                            type="date"
                            className="hisobot__date-input"
                            value={from}
                            max={to}
                            tabIndex={-1}
                            aria-hidden="true"
                            onChange={handleFilter(setFrom)}
                        />
                    </div>
                </div>

                <div className="hisobot__field">
                    <span className="hisobot__label">
                        {t("hisobot.filters.to")}
                    </span>
                    <div className="hisobot__control">
                        <button
                            type="button"
                            className="hisobot__date"
                            onClick={() => openPicker(toRef)}
                        >
                            <span>{formatDate(to)}</span>
                            <FiCalendar />
                        </button>
                        <input
                            ref={toRef}
                            type="date"
                            className="hisobot__date-input"
                            value={to}
                            min={from}
                            tabIndex={-1}
                            aria-hidden="true"
                            onChange={handleFilter(setTo)}
                        />
                    </div>
                </div>

                <button
                    type="button"
                    className="hisobot__export"
                    onClick={handleExport}
                >
                    <FiDownload />
                    <span>{t("hisobot.filters.excel")}</span>
                </button>
            </div>

            {/* Statistika kartalari */}
            <div className="hisobot__stats">
                <div className="hisobot__card hisobot__stat">
                    <span className="hisobot__stat-label">
                        {t("hisobot.stats.average")}
                    </span>
                    <div className="hisobot__stat-row">
                        <strong className="hisobot__stat-value hisobot__stat-value--good">
                            {stats.average}%
                        </strong>
                        <span className="hisobot__stat-hint">
                            {t("hisobot.stats.averageHint")}
                        </span>
                    </div>
                </div>

                <div className="hisobot__card hisobot__stat">
                    <span className="hisobot__stat-label">
                        {t("hisobot.stats.lessons")}
                    </span>
                    <div className="hisobot__stat-row">
                        <strong className="hisobot__stat-value">
                            {stats.lessons}
                        </strong>
                        <span className="hisobot__stat-hint">
                            {t("hisobot.stats.lessonsHint", {
                                month: monthName,
                            })}
                        </span>
                    </div>
                </div>

                <div className="hisobot__card hisobot__stat">
                    <span className="hisobot__stat-label">
                        {t("hisobot.stats.atRisk")}
                    </span>
                    <div className="hisobot__stat-row">
                        <strong className="hisobot__stat-value hisobot__stat-value--bad">
                            {stats.atRisk}
                        </strong>
                        <span className="hisobot__stat-hint">
                            {t("hisobot.stats.atRiskHint")}
                        </span>
                    </div>
                </div>
            </div>

            {/* Jadval */}
            <div className="hisobot__card hisobot__table">
                <div className="hisobot__row hisobot__row--head">
                    <span className="hisobot__cell">
                        {t("hisobot.table.student")}
                    </span>
                    {COLUMNS.map((col) => (
                        <span key={col.key} className={cellClass(col)}>
                            {t(`hisobot.table.${col.key}`)}
                        </span>
                    ))}
                    <span className="hisobot__cell">
                        {t("hisobot.table.attendance")}
                    </span>
                </div>

                {pageItems.length === 0 ? (
                    <div className="hisobot__empty">
                        <FiSearch className="hisobot__empty-icon" />
                        <p className="hisobot__empty-text">
                            {t("hisobot.empty")}
                        </p>
                    </div>
                ) : (
                    pageItems.map((student, index) => {
                        const tone = getPercentTone(student.percent);
                        const avatarTone =
                            AVATAR_TONES[
                                ((page - 1) * PAGE_SIZE + index) %
                                    AVATAR_TONES.length
                            ];

                        return (
                            <div key={student.id} className="hisobot__row">
                                <div className="hisobot__cell hisobot__student">
                                    <span
                                        className={`hisobot__avatar hisobot__avatar--${avatarTone}`}
                                    >
                                        {getInitials(student.name)}
                                    </span>
                                    <span className="hisobot__name">
                                        {student.name}
                                    </span>
                                </div>

                                {COLUMNS.map((col) => {
                                    const value = student[col.key];
                                    const zero =
                                        value === 0 && col.key !== "total";
                                    return (
                                        <span
                                            key={col.key}
                                            className={cellClass(
                                                col,
                                                `hisobot__cell--${col.tone}${zero ? " hisobot__cell--zero" : ""}`,
                                            )}
                                        >
                                            {value}
                                        </span>
                                    );
                                })}

                                <div className="hisobot__cell hisobot__rate">
                                    <progress
                                        className={`hisobot__progress hisobot__progress--${tone}`}
                                        value={student.percent}
                                        max={100}
                                    />
                                    <span
                                        className={`hisobot__percent hisobot__percent--${tone}`}
                                    >
                                        {student.percent}%
                                    </span>
                                </div>
                            </div>
                        );
                    })
                )}

                {students.length > 0 && (
                    <footer className="hisobot__footer">
                        <span className="hisobot__range">
                            {t("hisobot.pagination.range", {
                                from: rangeFrom,
                                to: rangeTo,
                                total: students.length,
                            })}
                        </span>

                        <div className="hisobot__pager">
                            <button
                                type="button"
                                className="hisobot__pager-btn"
                                aria-label={t("hisobot.pagination.prev")}
                                disabled={page === 1}
                                onClick={() =>
                                    setPage((p) => Math.max(1, p - 1))
                                }
                            >
                                <FiChevronLeft />
                            </button>
                            <button
                                type="button"
                                className="hisobot__pager-btn"
                                aria-label={t("hisobot.pagination.next")}
                                disabled={page === totalPages}
                                onClick={() =>
                                    setPage((p) => Math.min(totalPages, p + 1))
                                }
                            >
                                <FiChevronRight />
                            </button>
                        </div>
                    </footer>
                )}
            </div>
        </section>
    );
};

export default Report;
