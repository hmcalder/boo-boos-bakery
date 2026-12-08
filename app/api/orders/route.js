import { pool } from "../../../lib/db";
import { getCurrentUser } from "../../../lib/session";

export async function POST(request) {

    try {
        const user = await getCurrentUser();

        //check whether the customer is logged in
        if (!user) {
            return Response.json({
                error: "Please log in before placing an order."
            }, { status: 401 });
        }

        //get the order information from the customer 
        const body = await request.json();

        //check that the request contains an object
        if (body === null || typeof body !== "object" || Array.isArray(body)) {
            return Response.json({
                error: "Invalid order information."
            }, { status: 400 });
        }
        const { item, quantity, eventDate, description } = body;


        //check that the order information contains the correct types
        if (typeof item !== "string" ||
            typeof eventDate !== "string" ||
            (description !== undefined && typeof description !== "string")) {
            return Response.json({
                error: "Invalid order information."
            }, { status: 400 });
        }



        //check that all required fields were entered 
        if (!item || !quantity || !eventDate) {
            return Response.json({
                error: "Please complete all required order fields."
            }, { status: 400 });
        }

        //check that the selected item is on the bakery menu
        const allowedItems = [
            "Custom Cake",
            "Cupcakes",
            "Macarons",
            "Cookies",
            "Event Catering"
        ];

        if (!allowedItems.includes(item)) {
            return Response.json({
                error: "Please select a valid bakery item."
            }, { status: 400 });
        }

        //check that the quantity is a positive whole number 
        if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
            return Response.json({
                error: "Quantity must be a positive whole number."
            }, { status: 400 });
        }

        //check that the event date has the correct format
        if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
            return Response.json({
                error: "Please enter a valid event date."
            }, { status: 400 });
        }

        //check that the date actually exists
        const date = new Date(eventDate);

        if (isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== eventDate) {
            return Response.json({
                error: "Please enter a valid event date."
            }, { status: 400 });
        }

        //check that the event date is not in the past
        const today = new Date().toLocaleDateString("en-CA", {
            timeZone: "America/New_York",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        });

        if (eventDate < today) {
            return Response.json({
                error: "The event date cannot be in the past."
            }, { status: 400 });
        }


            //save the customer's order to Neon
            const result = await pool.query(
                `INSERT INTO orders
                (user_id, item, description, quantity, event_date)
                VALUES ($1, $2, $3, $4, $5)
                RETURNING *`,
                [
                    user.id,
                    item,
                    description || null,
                    Number(quantity),
                    eventDate
                ]
            );

            return Response.json({
                message: "Your order request has been submitted successfully! Please expect an email with pricing information and any additional questions we may have about your order.",
                order: result.rows[0]
            }, { status: 201 });
    }
    catch (error) {
        return Response.json({
            error: "Something went wrong. Please try again."
        }, { status: 500 });
    }
}


export async function GET() {
    try {
        const user = await getCurrentUser();

        // Require login
        if (!user) {
            return Response.json({
                error: "Please log in to view orders."
            }, { status: 401 });
        }

        let result;

        // Admin can retrieve all orders
        if (user.role === "admin") {
            result = await pool.query(
                `SELECT orders.*, users.name, users.email
                 FROM orders
                 JOIN users ON orders.user_id = users.id
                 ORDER BY orders.id DESC`
            );
        }
        else {
            // Customers can only retrieve their own orders
            result = await pool.query(
                `SELECT * FROM orders
                 WHERE user_id = $1
                 ORDER BY id DESC`,
                [user.id]
            );
        }

        return Response.json({
            orders: result.rows
        });

    }
    catch (error) {
        return Response.json({
            error: "Something went wrong. Please try again."
        }, { status: 500 });
    }
}