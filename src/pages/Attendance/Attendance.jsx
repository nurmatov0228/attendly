import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
    FiCalendar,
    FiCheckSquare,
    FiChevronDown,
    FiChevronLeft,
    FiChevronRight,
    FiInbox,
} from "react-icons/fi";
import PageHeader from "../../components/PageHeader/PageHeader";
import { groups, getStudents, STATUSES } from "./attendanceData";
import { saveAttendanceRequest } from "../../services/attendanceService";
import "./Attendance.scss";

const PAGE_SIZE = 10;
const AVATAR_TONES = ["blue", "indigo", "green", "pink", "amber"];

const toISODate = (date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
        date.getDate(),
    ).padStart(2, "0")}`;

const formatDate = (iso) => {
    if (!iso) return "—";
    const [year, month, day] = iso.split("-");
    return `${day}.${month}.${year}`;
};

const buildRecords = (students) =>
    Object.fromEntries(
        students.map((student) => [
            student.id,
            { status: student.status, note: student.note },
        ]),
    );

const SelectField = ({ id, label, value, options, onChange }) => (
    <div className="attendance__field">
        <label className="attendance__label" htmlFor={id}>
            {label}
        </label>
        <div className="attendance__control-wrap">
            <select
                id={id}
                className="attendance__control attendance__control--select"
                value={value}
                onChange={(event) => onChange(event.target.value)}
            >
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
            <FiChevronDown className="attendance__control-icon" />
        </div>
    </div>
);

const Attendance = () => {
    const { t } = useTranslation();

    const dateRef = useRef(null);
    const savedTimerRef = useRef(null);

    const [groupId, setGroupId] = useState(groups[0].id);
    const [subject, setSubject] = useState(groups[0].subjects[0]);
    const [date, setDate] = useState(() => toISODate(new Date()));
    const [page, setPage] = useState(1);
    const [saveState, setSaveState] = useState("idle"); // idle | saving | saved | error

    const students = useMemo(() => getStudents(groupId), [groupId]);
    const [records, setRecords] = useState(() => buildRecords(students));

    const currentGroup = groups.find((group) => group.id === groupId);

    // Timerni sahifadan chiqqanda tozalash
    useEffect(() => () => clearTimeout(savedTimerRef.current), []);

    const markDirty = () => {
        if (saveState !== "idle") setSaveState("idle");
    };

    const handleGroupChange = (newGroupId) => {
        const newGroup = groups.find((group) => group.id === newGroupId);
        setGroupId(newGroupId);
        setSubject(newGroup.subjects[0]);
        setRecords(buildRecords(getStudents(newGroupId)));
        setPage(1);
        markDirty();
    };

    const handleSubjectChange = (value) => {
        setSubject(value);
        markDirty();
    };

    const handleDateChange = (event) => {
        setDate(event.target.value);
        markDirty();
    };

    const openDatePicker = () => {
        const input = dateRef.current;
        if (!input) return;
        try {
            if (typeof input.showPicker === "function") input.showPicker();
            else input.focus();
        } catch {
            input.focus();
        }
    };

    const updateRecord = (studentId, patch) => {
        setRecords((prev) => ({
            ...prev,
            [studentId]: { ...prev[studentId], ...patch },
        }));
        markDirty();
    };

    const handleMarkAll = () => {
        setRecords((prev) =>
            Object.fromEntries(
                students.map((student) => [
                    student.id,
                    { ...prev[student.id], status: "present" },
                ]),
            ),
        );
        markDirty();
    };

    const handleSave = async () => {
        setSaveState("saving");
        try {
            await saveAttendanceRequest({
                groupId,
                subject,
                date,
                records: students.map((student) => ({
                    studentId: student.id,
                    ...records[student.id],
                })),
            });
            setSaveState("saved");
            clearTimeout(savedTimerRef.current);
            savedTimerRef.current = setTimeout(
                () => setSaveState("idle"),
                2500,
            );
        } catch (error) {
            console.error("Davomatni saqlashda xato:", error);
            setSaveState("error");
        }
    };

    // Hisoblagichlar (barcha sahifalar bo'yicha)
    const counts = useMemo(() => {
        const result = { present: 0, absent: 0, late: 0, excused: 0 };
        Object.values(records).forEach((record) => {
            result[record.status] += 1;
        });
        return result;
    }, [records]);

    // Sahifalash
    const total = students.length;
    const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
    const pageStart = (page - 1) * PAGE_SIZE;
    const pageStudents = students.slice(pageStart, pageStart + PAGE_SIZE);
    const from = total === 0 ? 0 : pageStart + 1;
    const to = Math.min(page * PAGE_SIZE, total);

    const saveLabel = {
        idle: t("attendance.save"),
        error: t("attendance.save"),
        saving: t("attendance.saving"),
        saved: t("attendance.saved"),
    }[saveState];

    return (
        <div className="attendance">
            <PageHeader
                title={t("attendance.title")}
                subtitle={t("attendance.subtitle")}
            />

            {/* Filtrlar */}
            <section className="attendance__panel attendance__filters">
                <SelectField
                    id="attendance-group"
                    label={t("attendance.filters.group")}
                    value={groupId}
                    options={groups.map((group) => group.id)}
                    onChange={handleGroupChange}
                />

                <SelectField
                    id="attendance-subject"
                    label={t("attendance.filters.subject")}
                    value={subject}
                    options={currentGroup.subjects}
                    onChange={handleSubjectChange}
                />

                <div className="attendance__field">
                    <span
                        className="attendance__label"
                        id="attendance-date-label"
                    >
                        {t("attendance.filters.date")}
                    </span>
                    <div className="attendance__control-wrap">
                        <button
                            type="button"
                            className="attendance__control attendance__control--date"
                            aria-labelledby="attendance-date-label"
                            onClick={openDatePicker}
                        >
                            {formatDate(date)}
                        </button>
                        <FiCalendar className="attendance__control-icon" />
                        <input
                            ref={dateRef}
                            type="date"
                            className="attendance__date-input"
                            value={date}
                            onChange={handleDateChange}
                            tabIndex={-1}
                            aria-hidden="true"
                        />
                    </div>
                </div>

                <button
                    type="button"
                    className="attendance__mark-all"
                    onClick={handleMarkAll}
                    disabled={total === 0}
                >
                    <FiCheckSquare className="attendance__mark-all-icon" />
                    {t("attendance.filters.markAll")}
                </button>
            </section>

            {/* Talabalar jadvali */}
            <section className="attendance__panel attendance__table">
                {total === 0 ? (
                    <div className="attendance__empty">
                        <FiInbox className="attendance__empty-icon" />
                        <p>{t("attendance.empty")}</p>
                    </div>
                ) : (
                    <>
                        <div className="attendance__row attendance__row--head">
                            <span>{t("attendance.table.number")}</span>
                            <span>{t("attendance.table.student")}</span>
                            <span>{t("attendance.table.status")}</span>
                            <span>{t("attendance.table.note")}</span>
                        </div>

                        {pageStudents.map((student, index) => {
                            const number = pageStart + index + 1;
                            const record = records[student.id];
                            const tone =
                                AVATAR_TONES[
                                    (number - 1) % AVATAR_TONES.length
                                ];

                            return (
                                <div
                                    key={student.id}
                                    className="attendance__row"
                                >
                                    <span className="attendance__number">
                                        {number}
                                    </span>

                                    <div className="attendance__student">
                                        <span
                                            className={`attendance__avatar attendance__avatar--${tone}`}
                                        >
                                            {student.initials}
                                        </span>
                                        <span className="attendance__name">
                                            {student.name}
                                        </span>
                                    </div>

                                    <div
                                        className="attendance__statuses"
                                        role="radiogroup"
                                        aria-label={t(
                                            "attendance.table.status",
                                        )}
                                    >
                                        {STATUSES.map((status) => (
                                            <button
                                                key={status}
                                                type="button"
                                                role="radio"
                                                aria-checked={
                                                    record.status === status
                                                }
                                                className={`attendance__status attendance__status--${status}`}
                                                onClick={() =>
                                                    updateRecord(student.id, {
                                                        status,
                                                    })
                                                }
                                            >
                                                {t(
                                                    `attendance.status.${status}`,
                                                )}
                                            </button>
                                        ))}
                                    </div>

                                    <input
                                        type="text"
                                        className="attendance__note"
                                        placeholder={t(
                                            "attendance.table.notePlaceholder",
                                        )}
                                        aria-label={t("attendance.table.note")}
                                        value={record.note}
                                        onChange={(event) =>
                                            updateRecord(student.id, {
                                                note: event.target.value,
                                            })
                                        }
                                    />
                                </div>
                            );
                        })}

                        <div className="attendance__pagination">
                            <p className="attendance__pagination-info">
                                {t("attendance.pagination.info", {
                                    from,
                                    to,
                                    total,
                                })}
                            </p>
                            <div className="attendance__pagination-buttons">
                                <button
                                    type="button"
                                    className="attendance__page-btn"
                                    aria-label={t("attendance.pagination.prev")}
                                    disabled={page === 1}
                                    onClick={() => setPage((prev) => prev - 1)}
                                >
                                    <FiChevronLeft />
                                </button>
                                <button
                                    type="button"
                                    className="attendance__page-btn"
                                    aria-label={t("attendance.pagination.next")}
                                    disabled={page === pageCount}
                                    onClick={() => setPage((prev) => prev + 1)}
                                >
                                    <FiChevronRight />
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </section>

            {/* Xulosa + Saqlash */}
            <section className="attendance__panel attendance__summary">
                <ul className="attendance__stats">
                    {STATUSES.map((status) => (
                        <li key={status} className="attendance__stat">
                            <span
                                className={`attendance__dot attendance__dot--${status}`}
                            />
                            <span className="attendance__stat-label">
                                {t(`attendance.status.${status}`)}
                            </span>
                            <strong className="attendance__stat-count">
                                {counts[status]}
                            </strong>
                        </li>
                    ))}
                </ul>

                <div className="attendance__summary-end">
                    <span className="attendance__total">
                        {t("attendance.total", { value: total })}
                    </span>
                    <button
                        type="button"
                        className={`attendance__save${
                            saveState === "saved"
                                ? " attendance__save--saved"
                                : ""
                        }`}
                        onClick={handleSave}
                        disabled={saveState === "saving" || total === 0}
                    >
                        {saveLabel}
                    </button>
                </div>

                {saveState === "error" && (
                    <p className="attendance__error" role="alert">
                        {t("attendance.saveError")}
                    </p>
                )}
            </section>
        </div>
    );
};

export default Attendance;
