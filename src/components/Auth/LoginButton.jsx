import React from "react";
import { startAirtableLogin } from "../../api/authApi";

export default function LoginButton() {
    return (
        <button className="btn btn-primary" onClick={startAirtableLogin}>
            Login with Airtable
        </button>
    );
}
