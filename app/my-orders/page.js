import { pool } from "../../lib/db";
import { getCurrentUser } from "../../lib/session";

export default async function MyOrders() {

    const user = await getCurrentUser();

    // Check whether the customer is logged in
    if (!user) {
        return (
            <main>
                <h2>My Orders</h2>
                <p>Please log in to view your orders.</p>
            </main>
        );
    }

    // Retrieve only this customer's orders
    const result = await pool.query(
        "SELECT * FROM orders WHERE user_id = $1 ORDER BY id DESC",
        [user.id]
    );

    const orders = result.rows;

    return (
        <main>
            <section id="my-orders">
                <h2>My Orders</h2>
                <p>Welcome back, {user.name}!</p>
                <p>You have {orders.length} order(s).</p>

                <div id="orders-list">
                    {orders.map((order) => (
                        <div className="order-card" key={order.id}>
                            <h3>Order #{order.id}</h3>

                            <p>Item: {order.item}</p>
                            <p>Quantity: {order.quantity}</p>
                            <p>Event Date: {new Date(order.event_date).toISOString().slice(0,10)}</p>
                            <p>Special Instructions: {order.description || "None"}</p>
                            <p>Status: {order.status}</p>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}