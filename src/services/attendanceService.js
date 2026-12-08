// import api from "./api"; // sizdagi axios instance

export const saveAttendanceRequest = async (payload) => {
    // Backend tayyor bo'lganda:
    // const { data } = await api.post("/attendance", payload);
    // return data;

    await new Promise((resolve) => setTimeout(resolve, 700));
    console.log("Saqlangan davomat:", payload);
    return { success: true };
};
