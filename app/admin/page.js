import { getCurrentUser } from "../../lib/session";
import { pool } from "../../lib/db";
import OrderStatus from "../components/orderStatus";

export default async function Admin() {

    const user = await getCurrentUser();

    // Check whether the user is logged in
    if (!user) {
        return (
            <main>
                <h2>Access Denied</h2>
                <p>Please log in to access the admin dashboard.</p>
            </main>
        );
    }

    // Check whether the user is an administrator
    if (user.role !== "admin") {
        return (
            <main>
                <h2>Access Denied</h2>
                <p>You do not have permission to view this page.</p>
            </main>
        );
    }

    // Retrieve all customer orders with customer information
    const result = await pool.query(
        `SELECT orders.*, users.name, users.email
     FROM orders
     JOIN users ON orders.user_id = users.id
     ORDER BY orders.id DESC`
    );

    const orders = result.rows;

    return (
        <main>
            <section id="admin">
                <div id="admin-header">
                    <h2>Welcome Back, {user.name}!</h2>
                    <p>Here's what's happening at Boo Boo's Bakery.</p>

                    <div id="admin-summary">
                        <h3>{orders.length}</h3>
                        <p>Total Orders</p>
                    </div>
                </div>
                <div id="admin-orders-list">
                    {orders.map((order) => (
                        <div className="order-card" key={order.id}>
                            <h3>Order #{order.id}</h3>

                            <p>Customer: {order.name}</p>
                            <p>Email: {order.email}</p>

                            <p>Item: {order.item}</p>
                            <p>Quantity: {order.quantity}</p>

                            <p>
                                Event Date: {new Date(order.event_date).toISOString().slice(0, 10)}
                            </p>

                            <p>
                                Special Instructions: {order.description || "None"}
                            </p>

                            <OrderStatus
                                orderId={order.id}
                                currentStatus={order.status}
                            />
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}