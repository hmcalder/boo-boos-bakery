"use client";

import { useState } from "react";

export default function OrderStatus({ orderId, currentStatus }) {

    const [status, setStatus] = useState(currentStatus);

    async function handleSave() {
        try {
            const response = await fetch(`/api/orders/${orderId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: status
                })
            });

            const data = await response.json();

            if (response.ok) {
                alert(data.message);
            }
            else {
                alert(data.error);
            }
        }
        catch (error) {
            alert("Something went wrong. Please try again.");
        }
    }
    return (
        <div className="order-status">
            <label htmlFor={`status-${orderId}`}>
                Order Status:
            </label>

            <select
                id={`status-${orderId}`}
                value={status}
                onChange={(e) => setStatus(e.target.value)}
            >
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
            </select>

            <button type="button" onClick={handleSave}>
                Save Status
            </button>
        </div>
    );
}