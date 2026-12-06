import api from "./axios";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

// Backend tayyor bo'lguncha vaqtinchalik login
// login: admin, parol: 12345678
const mockLogin = ({ login, password }) =>
    new Promise((resolve, reject) => {
        setTimeout(() => {
            if (login === "admin" && password === "12345678") {
                resolve({
                    token: "mock-token-attendly",
                    user: {
                        id: 1,
                        login: "admin",
                        fullName: "Administrator",
                        role: "admin",
                    },
                });
            } else {
                reject({ response: { status: 401 } });
            }
        }, 700);
    });

export const loginRequest = async (payload) => {
    if (USE_MOCK) return mockLogin(payload);

    const { data } = await api.post("/auth/login", payload);
    return data; // { token, user }
};
