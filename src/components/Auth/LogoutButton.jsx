import React from "react";
import { useAuth } from "../../context/AuthContext";

export default function LogoutButton() {
    const { logout } = useAuth();
    return (
        <button className="btn btn-danger" onClick={logout}>
            Logout
        </button>
    );
}
