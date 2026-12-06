export const STATUSES = ["present", "absent", "late", "excused"];

export const groups = [
    { id: "FD-21", size: 26, subjects: ["Web dasturlash", "Ingliz tili"] },
    { id: "FD-22", size: 25, subjects: ["Ma'lumotlar bazasi"] },
    { id: "FD-23", size: 24, subjects: ["Algoritmlar"] },
];

const NAMES = [
    "Sherzod Abdullayev",
    "Sardor Aliyev",
    "Jasur Karimov",
    "Madina Yusupova",
    "Dilnoza Rahimova",
    "Otabek Ergashev",
    "Malika Nazarova",
    "Bobur Toshmatov",
    "Aziz Qodirov",
    "Zarina Ismoilova",
    "Nodira Karimova",
    "Shahzod Umarov",
    "Gulnora Saidova",
    "Akmal Yo'ldoshev",
    "Kamola Rustamova",
    "Behzod Normatov",
    "Feruza Abdullayeva",
    "Ulug'bek Sobirov",
    "Nigora Tursunova",
    "Doston Mirzayev",
    "Laylo Xolmatova",
    "Javohir Ibragimov",
    "Sevara Qosimova",
    "Rustam Hasanov",
    "Mohira Alimova",
    "Anvar Sodiqov",
];

// Demo uchun: FD-21 guruhida avvaldan belgilangan holatlar
const DEMO_RECORDS = {
    2: { status: "absent" },
    5: { status: "late", note: "10 daqiqa kechikdi" },
    7: { status: "excused", note: "Kasallik, ma'lumotnoma bor" },
    19: { status: "absent" },
};

const getInitials = (name) =>
    name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

export const getStudents = (groupId) => {
    const group = groups.find((item) => item.id === groupId);
    if (!group) return [];

    return NAMES.slice(0, group.size).map((name, index) => {
        const demo = groupId === "FD-21" ? DEMO_RECORDS[index] : undefined;
        return {
            id: `${groupId}-${index + 1}`,
            name,
            initials: getInitials(name),
            status: demo?.status ?? "present",
            note: demo?.note ?? "",
        };
    });
};
