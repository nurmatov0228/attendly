import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
} from "react";
import { loginRequest } from "../api/auth";
import { clearAuth, getToken, getUser, saveAuth } from "../utils/authStorage";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(getToken());
    const [user, setUser] = useState(getUser());

    const login = useCallback(
        async ({ login: username, password, remember }) => {
            const data = await loginRequest({ login: username, password });
            saveAuth(data, remember);
            setToken(data.token);
            setUser(data.user);
            return data;
        },
        [],
    );

    const logout = useCallback(() => {
        clearAuth();
        setToken(null);
        setUser(null);
    }, []);

    const value = useMemo(
        () => ({ token, user, isAuth: Boolean(token), login, logout }),
        [token, user, login, logout],
    );

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth faqat AuthProvider ichida ishlatilishi kerak");
    }
    return context;
};
