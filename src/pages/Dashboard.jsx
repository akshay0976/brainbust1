import React from "react";
import { useAuth } from "../context/AuthContext";
import LoginButton from "../components/Auth/LoginButton";
import LogoutButton from "../components/Auth/LogoutButton";
import { Link } from "react-router-dom";

export default function Dashboard() {
    const { user } = useAuth();

    return (
        <div className="row" style={{ gridTemplateColumns: "1fr" }}>
            <div className="card">
                <h2 style={{ marginTop: 0 }}>Dashboard</h2>
                {!user ? (
                    <>
                        <p>Sign in to connect your Airtable and start building forms.</p>
                        <LoginButton />
                    </>
                ) : (
                    <>
                        <p>Welcome, <strong>{user.name || "User"}</strong>!</p>
                        <div className="toolbar">
                            <LogoutButton />
                            <Link className="btn btn-ghost" to="/form-builder">Create a Form</Link>
                            <Link className="btn btn-ghost" to="/form/demo-123">Open Demo Form</Link>
                        </div>
                    </>
                )}
            </div>

            <div className="card">
                <h3 style={{ marginTop: 0 }}>What you can do here</h3>
                <ul>
                    <li>Connect to Airtable using OAuth</li>
                    <li>Select base/table and pick fields for your form</li>
                    <li>Add simple conditional logic to show/hide questions</li>
                    <li>Share the public form URL with respondents</li>
                </ul>
            </div>
        </div>
    );
}
