import React, { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";

export default function UserProfile({ user }) {
    const { theme } = useContext(AppContext);

    return (
        <li style={{
            padding: "10px",
            borderBottom: "2px solid",
            borderColor: theme === "light" ? "#ccc" : "#555"
        }}>
            <strong>{user.name}</strong> — {user.age} років
        </li>
    );
}