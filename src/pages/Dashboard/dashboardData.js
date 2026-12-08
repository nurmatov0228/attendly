export const dashboardData = {
    user: { name: "Aziza Karimova", role: "teacher" },

    stats: {
        todayRate: 92,
        rateDiff: 3,
        totalStudents: 248,
        groupsCount: 8,
        absent: 19,
        absentDiff: 4,
        late: 7,
    },

    // Dushanba → Shanba, foizda
    weekly: [94, 91, 88, 95, 90, 92],

    absentees: [
        { id: 1, name: "Jasur Karimov", group: "FD-21", count: 6 },
        { id: 2, name: "Madina Yusupova", group: "FD-22", count: 5 },
        { id: 3, name: "Sardor Aliyev", group: "FD-21", count: 4 },
        { id: 4, name: "Dilnoza Rahimova", group: "FD-23", count: 4 },
        { id: 5, name: "Otabek Ergashev", group: "FD-22", count: 3 },
    ],

    lessons: [
        {
            id: 1,
            time: "08:30",
            group: "FD-21",
            subject: "Web dasturlash",
            present: 24,
            total: 26,
            marked: true,
        },
        {
            id: 2,
            time: "10:00",
            group: "FD-22",
            subject: "Ma'lumotlar bazasi",
            present: 21,
            total: 25,
            marked: true,
        },
        {
            id: 3,
            time: "11:30",
            group: "FD-23",
            subject: "Algoritmlar",
            present: 0,
            total: 24,
            marked: false,
        },
        {
            id: 4,
            time: "13:30",
            group: "FD-21",
            subject: "Ingliz tili",
            present: 0,
            total: 26,
            marked: false,
        },
    ],

    notifications: [],
};
