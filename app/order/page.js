"use client";

import { useState } from 'react';



export default function Order() {

    const [item, setItem] = useState("");
    const [quantity, setQuantity] = useState("");
    const [eventDate, setEventDate] = useState("");
    const [description, setDescription] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const response = await fetch("/api/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    item: item,
                    quantity: quantity,
                    eventDate: eventDate,
                    description: description
                })
            });

            const data = await response.json();

            if (response.ok) {
                alert(data.message);

                setItem("");
                setQuantity("");
                setEventDate("");
                setDescription("");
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
        <main>
            <section id="order">
                <h2>Place an Order</h2>
                <p>
                    Ready for something sweet? Place your custom order
                    with Boo Boo's Bakery!
                </p>

                <form id="order-form" onSubmit={handleSubmit}>

                    <label htmlFor="item">What would you like to order?</label>
                    <select
                        id="item"
                        name="item"
                        value={item}
                        onChange={(e) => setItem(e.target.value)}
                        required
                    >
                        <option value="">Select an item</option>
                        <option value="Custom Cake">Custom Cake</option>
                        <option value="Cupcakes">Cupcakes</option>
                        <option value="Macarons">Macarons</option>
                        <option value="Cookies">Cookies</option>
                        <option value="Event Catering">Event Catering</option>
                    </select>

                    <label htmlFor="quantity">Quantity:</label>
                    <input
                        type="number"
                        id="quantity"
                        name="quantity"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        required
                    />

                    <label htmlFor="event-date">When do you need your order?</label>
                    <input
                        type="date"
                        id="event-date"
                        name="event_date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        required
                    />

                    <label htmlFor="description">Special Instructions:</label>
                    <textarea
                        id="description"
                        name="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Tell us about flavors, colors, designs, or other requests!"
                    />

                    <button type="submit">Place Order</button>

                </form>
            </section>
        </main>
    );
}