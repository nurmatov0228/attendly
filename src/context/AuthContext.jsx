import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
} from "react";

const TOKEN_KEY = "token";
const USER_KEY = "user";

const AuthContext = createContext(null);

const readUser = () => {
    try {
        return JSON.parse(localStorage.getItem(USER_KEY));
    } catch {
        return null;
    }
};

export const AuthProvider = ({ children }) => {
    // Sinxron o'qiladi, shuning uchun "yuklanish" holati kerak emas
    const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
    const [user, setUser] = useState(readUser);

    const login = useCallback(({ token: newToken, user: newUser }) => {
        localStorage.setItem(TOKEN_KEY, newToken);
        localStorage.setItem(USER_KEY, JSON.stringify(newUser));
        setToken(newToken);
        setUser(newUser);
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setToken(null);
        setUser(null);
    }, []);

    const value = useMemo(
        () => ({ user, token, isAuthenticated: Boolean(token), login, logout }),
        [user, token, login, logout],
    );

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth faqat AuthProvider ichida ishlatiladi");
    }
    return context;
};
