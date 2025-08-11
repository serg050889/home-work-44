import React, { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";
import UserProfile from "./UserProfile.jsx";

export default function UserList() {
    const { users, theme, toggleTheme } = useContext(AppContext);

    return (
        <div style={{
            background: theme === "light" ? "#f9f9f9" : "#333",
            color: theme === "light" ? "#000" : "#fff",
            padding: "20px",
            borderRadius: "8px"
        }}>
            <h2>Список користувачів</h2>
            <button onClick={toggleTheme}>
                Змінити тему (зараз: {theme})
            </button>
            <ul>
                {users.map(user => (
                    <UserProfile key={user.id} user={user} />
                ))}
            </ul>
        </div>
    );
}