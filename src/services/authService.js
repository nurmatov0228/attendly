// import api from "./api"; // sizdagi axios instance

export const loginRequest = async ({ login, password }) => {
    // Backend tayyor bo'lganda:
    // const { data } = await api.post("/auth/login", { login, password });
    // return data; // { token, user }

    await new Promise((resolve) => setTimeout(resolve, 600));

    if (!login.trim() || !password.trim()) {
        throw new Error("INVALID_CREDENTIALS");
    }

    return {
        token: "mock-token",
        user: { name: "Aziza Karimova", role: "teacher" },
    };
};
