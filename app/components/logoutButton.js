"use client";

export default function LogoutButton() {

    async function handleLogout() {

        const response = await fetch("/api/logout", {
            method: "POST"
        });

        const data = await response.json();

        if (response.ok) {
            window.location.href = "/login";
        }
        else {
            alert(data.error);
        }
    }

    return (
        <button type="button" onClick={handleLogout}>
            Log Out
        </button>
    );
}