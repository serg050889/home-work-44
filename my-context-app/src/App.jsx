import React from "react";
import { AppProvider } from "./context/AppContext.jsx";
import UserList from "./components/UserList.jsx";

export default function App() {
    return (
        <AppProvider>
            <div style={{ maxWidth: "600px", margin: "0 auto" }}>
                <h1>My Context App</h1>
                <UserList />
            </div>
        </AppProvider>
    );
}