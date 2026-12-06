import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
    FiBell,
    FiCheckCircle,
    FiClock,
    FiInbox,
    FiUsers,
    FiXCircle,
} from "react-icons/fi";
import { dashboardData } from "./dashboardData";
import "./Dashboard.scss";
import LanguageSwitcher from "../../components/LanguageSwitcher/LanguageSwitcher";
import { useAuth } from "../../context/AuthContext";

/* ---------- Yordamchi qismlar ---------- */

const getInitials = (name) =>
    name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

const EmptyState = ({ text }) => (
    <div className="empty">
        <FiInbox className="empty__icon" />
        <p className="empty__text">{text}</p>
    </div>
);

const CHART = { left: 56, right: 632, top: 30, bottom: 270, barWidth: 56 };
const GRID_LINES = [100, 75, 50, 25, 0];
const AttendanceChart = ({ data, labels, activeIndex, ariaLabel }) => {
    const { left, right, top, bottom, barWidth } = CHART;
    const slot = (right - left) / data.length;
    const yOf = (value) => bottom - (value / 100) * (bottom - top);
    return (
        <svg
            className="chart__svg"
            viewBox="0 0 640 320"
            role="img"
            aria-label={ariaLabel}
        >
            {GRID_LINES.map((value) => (
                <g key={value}>
                    <line
                        className="chart__grid"
                        x1={left}
                        x2={right}
                        y1={yOf(value)}
                        y2={yOf(value)}
                    />
                    <text
                        className="chart__axis"
                        x={left - 12}
                        y={yOf(value) + 4}
                        textAnchor="end"
                    >
                        {value}%
                    </text>
                </g>
            ))}

            {data.map((value, index) => {
                const x = left + slot * index + (slot - barWidth) / 2;
                const y = yOf(value);
                const isActive = index === activeIndex;

                return (
                    <g key={labels[index]}>
                        <rect
                            className={`chart__bar${isActive ? " chart__bar--active" : ""}`}
                            x={x}
                            y={y}
                            width={barWidth}
                            height={bottom - y}
                            rx="6"
                        />
                        <text
                            className="chart__value"
                            x={x + barWidth / 2}
                            y={y - 8}
                            textAnchor="middle"
                        >
                            {value}%
                        </text>
                        <text
                            className={`chart__label${isActive ? " chart__label--active" : ""}`}
                            x={x + barWidth / 2}
                            y={bottom + 28}
                            textAnchor="middle"
                        >
                            {labels[index]}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
};

/* ---------- Asosiy sahifa ---------- */

const Dashboard = () => {
    const { t } = useTranslation();
    const [isNotifyOpen, setIsNotifyOpen] = useState(false);
    const notifyRef = useRef(null);

    const { user: authUser } = useAuth();
    const { stats, weekly, absentees, lessons, notifications } = dashboardData;
    const user = authUser ?? dashboardData.user;

    // Bildirishnoma oynasini tashqariga bosilganda yopish
    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                notifyRef.current &&
                !notifyRef.current.contains(event.target)
            ) {
                setIsNotifyOpen(false);
            }
        };
        document.addEventListener("mousedown", handleOutsideClick);
        return () =>
            document.removeEventListener("mousedown", handleOutsideClick);
    }, []);

    const today = new Date();
    const weekdays = t("dashboard.weekdays", { returnObjects: true });
    const months = t("dashboard.months", { returnObjects: true });
    const chartDays = t("dashboard.chart.days", { returnObjects: true });

    const dateText = t("dashboard.dateFormat", {
        weekday: weekdays[today.getDay()],
        day: today.getDate(),
        month: months[today.getMonth()],
        year: today.getFullYear(),
    });

    // Dushanba = 0 ... Shanba = 5, Yakshanba = 6 (grafikda yo'q)
    const todayIndex = (today.getDay() + 6) % 7;

    const statCards = [
        {
            key: "today",
            value: `${stats.todayRate}%`,
            icon: FiCheckCircle,
            tone: "green",
            note: t("dashboard.stats.todayNote", { value: stats.rateDiff }),
            noteTone: "green",
        },
        {
            key: "total",
            value: stats.totalStudents,
            icon: FiUsers,
            tone: "blue",
            note: t("dashboard.stats.totalNote", { value: stats.groupsCount }),
            noteTone: "muted",
        },
        {
            key: "absent",
            value: stats.absent,
            icon: FiXCircle,
            tone: "red",
            note: t("dashboard.stats.absentNote", { value: stats.absentDiff }),
            noteTone: "red",
        },
        {
            key: "late",
            value: stats.late,
            icon: FiClock,
            tone: "amber",
            note: t("dashboard.stats.lateNote"),
            noteTone: "muted",
        },
    ];

    return (
        <div className="dashboard">
            {/* Header */}
            <header className="dashboard__header">
                <div className="dashboard__heading">
                    <h1 className="dashboard__title">{t("dashboard.title")}</h1>
                    <p className="dashboard__date">{dateText}</p>
                </div>

                <div className="dashboard__profile">
                    <LanguageSwitcher />
                    <div className="notify" ref={notifyRef}>
                        <button
                            type="button"
                            className="notify__btn"
                            aria-label={t("layout.notifications")}
                            onClick={() => setIsNotifyOpen((prev) => !prev)}
                        >
                            <FiBell />
                        </button>

                        {isNotifyOpen && (
                            <div className="notify__panel">
                                <p className="notify__title">
                                    {t("layout.notifications")}
                                </p>
                                {notifications.length === 0 ? (
                                    <EmptyState
                                        text={t("layout.noNotifications")}
                                    />
                                ) : (
                                    <ul className="notify__list">
                                        {notifications.map((item) => (
                                            <li
                                                key={item.id}
                                                className="notify__item"
                                            >
                                                {item.text}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        )}
                    </div>

                    <span className="avatar avatar--blue avatar--lg">
                        {getInitials(user.name)}
                    </span>
                    <div className="dashboard__user">
                        <span className="dashboard__user-name">
                            {user.name}
                        </span>
                        <span className="dashboard__user-role">
                            {t(`layout.roles.${user.role}`)}
                        </span>
                    </div>
                </div>
            </header>

            {/* Statistika kartalari */}
            <section className="stats">
                {statCards.map(
                    ({ key, value, icon: Icon, tone, note, noteTone }) => (
                        <article key={key} className="panel stat">
                            <div className="stat__info">
                                <p className="stat__label">
                                    {t(`dashboard.stats.${key}`)}
                                </p>
                                <p className="stat__value">{value}</p>
                                <p
                                    className={`stat__note stat__note--${noteTone}`}
                                >
                                    {note}
                                </p>
                            </div>
                            <span className={`stat__icon stat__icon--${tone}`}>
                                <Icon />
                            </span>
                        </article>
                    ),
                )}
            </section>

            {/* Grafik + Ko'p qoldirayotganlar */}
            <section className="dashboard__row">
                <article className="panel chart">
                    <h2 className="panel__title">
                        {t("dashboard.chart.title")}
                    </h2>
                    <p className="panel__subtitle">
                        {t("dashboard.chart.subtitle")}
                    </p>

                    {weekly.length === 0 ? (
                        <EmptyState text={t("dashboard.empty")} />
                    ) : (
                        <AttendanceChart
                            data={weekly}
                            labels={chartDays}
                            activeIndex={todayIndex}
                            ariaLabel={t("dashboard.chart.title")}
                        />
                    )}
                </article>

                <article className="panel absentees">
                    <h2 className="panel__title">
                        {t("dashboard.absentees.title")}
                    </h2>
                    <p className="panel__subtitle">
                        {t("dashboard.absentees.subtitle")}
                    </p>

                    {absentees.length === 0 ? (
                        <EmptyState text={t("dashboard.empty")} />
                    ) : (
                        <ul className="absentees__list">
                            {absentees.map((student) => {
                                const tone =
                                    student.count >= 5 ? "red" : "amber";
                                return (
                                    <li
                                        key={student.id}
                                        className="absentees__item"
                                    >
                                        <span
                                            className={`avatar avatar--${tone}`}
                                        >
                                            {getInitials(student.name)}
                                        </span>
                                        <div className="absentees__info">
                                            <p className="absentees__name">
                                                {student.name}
                                            </p>
                                            <p className="absentees__group">
                                                {student.group}
                                            </p>
                                        </div>
                                        <span
                                            className={`badge badge--${tone}`}
                                        >
                                            {t("dashboard.absentees.times", {
                                                value: student.count,
                                            })}
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </article>
            </section>

            {/* Bugungi darslar */}
            <section className="panel lessons">
                <div className="lessons__top">
                    <h2 className="panel__title">
                        {t("dashboard.lessons.title")}
                    </h2>
                    <a className="lessons__action" href="/attendance">
                        {t("dashboard.lessons.action")}
                    </a>
                </div>

                {lessons.length === 0 ? (
                    <EmptyState text={t("dashboard.lessons.empty")} />
                ) : (
                    <div className="lessons__table">
                        <div className="lessons__row lessons__row--head">
                            <span>{t("dashboard.lessons.time")}</span>
                            <span>{t("dashboard.lessons.group")}</span>
                            <span>{t("dashboard.lessons.subject")}</span>
                            <span>{t("dashboard.lessons.attendance")}</span>
                            <span>{t("dashboard.lessons.status")}</span>
                        </div>

                        {lessons.map((lesson) => (
                            <div key={lesson.id} className="lessons__row">
                                <span className="lessons__time">
                                    {lesson.time}
                                </span>
                                <span className="lessons__group">
                                    {lesson.group}
                                </span>
                                <span className="lessons__subject">
                                    {lesson.subject}
                                </span>

                                <div className="lessons__attendance">
                                    <progress
                                        className={`lessons__progress${
                                            lesson.marked
                                                ? ""
                                                : " lessons__progress--empty"
                                        }`}
                                        value={lesson.present}
                                        max={lesson.total}
                                    />
                                    <span
                                        className={`lessons__count${
                                            lesson.marked
                                                ? ""
                                                : " lessons__count--pending"
                                        }`}
                                    >
                                        {lesson.marked
                                            ? `${lesson.present} / ${lesson.total}`
                                            : t("dashboard.lessons.pending")}
                                    </span>
                                </div>

                                <span
                                    className={`badge ${
                                        lesson.marked
                                            ? "badge--green"
                                            : "badge--amber"
                                    }`}
                                >
                                    {lesson.marked
                                        ? t("dashboard.lessons.marked")
                                        : t("dashboard.lessons.unmarked")}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Dashboard;
