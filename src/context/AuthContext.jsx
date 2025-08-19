import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // { name, email }
    const [token, setToken] = useState(null);

    useEffect(() => {
        // simple persistence for demo
        const saved = localStorage.getItem("auth");
        if (saved) {
            const { user: u, token: t } = JSON.parse(saved);
            setUser(u || null);
            setToken(t || null);
        }
    }, []);

    const login = (u, t) => {
        setUser(u);
        setToken(t);
        localStorage.setItem("auth", JSON.stringify({ user: u, token: t }));
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem("auth");
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
