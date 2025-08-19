import React, { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
// import { exchangeCodeForToken } from "../api/authApi"; // when backend is ready

export default function LoginCallback() {
    const [params] = useSearchParams();
    const navigate = useNavigate();
    const { login } = useAuth();

    useEffect(() => {
        const code = params.get("code");
        (async () => {
            try {
                // const { user, token } = await exchangeCodeForToken(code);
                // login(user, token);
                // For demo (since backend isn't wired yet):
                login({ name: "Airtable User", email: "user@example.com" }, "demo-token");
                navigate("/");
            } catch (e) {
                console.error(e);
                navigate("/");
            }
        })();
    }, [params, login, navigate]);

    return <div className="card">Completing login…</div>;
}
