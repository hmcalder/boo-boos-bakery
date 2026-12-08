import { pool } from "../../../../lib/db";
import { getCurrentUser } from "../../../../lib/session";

export async function PUT(request, { params }) {

    try {
        const user = await getCurrentUser();

        // Only administrators can update orders
        if (!user || user.role !== "admin") {
            return Response.json({
                error: "You do not have permission to update orders."
            }, { status: 403 });
        }

        // Get the order ID from the URL
        const { id } = await params;

        // Validate the order ID
        if (!Number.isSafeInteger(Number(id)) || Number(id) < 1) {
            return Response.json({
                error: "Invalid order ID."
            }, { status: 400 });
        }

        // Get the new status from the request
        const body = await request.json();

        // Check that the request contains an object
        if (body === null || typeof body !== "object" || Array.isArray(body)) {
            return Response.json({
                error: "Invalid order information."
            }, { status: 400 });
        }

        const { status } = body;

        // Check that the new status is valid
        const allowedStatuses = [
            "Pending",
            "Confirmed",
            "Completed",
            "Cancelled"
        ];

        if (!allowedStatuses.includes(status)) {
            return Response.json({
                error: "Please select a valid order status."
            }, { status: 400 });
        }
        // Update the order status in Neon
        const result = await pool.query(
            `UPDATE orders
            SET status = $1
            WHERE id = $2
            RETURNING *`,
            [status, Number(id)]
        );

        // Check whether the order exists
        if (result.rows.length === 0) {
            return Response.json({
                error: "Order not found."
            }, { status: 404 });
        }

        // Return the updated order
        return Response.json({
            message: "Order status updated successfully!",
            order: result.rows[0]
        });

    }
    catch (error) {
        return Response.json({
            error: "Something went wrong. Please try again."
        }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    try {
        const user = await getCurrentUser();

        // Only administrators can delete orders
        if (!user || user.role !== "admin") {
            return Response.json({
                error: "You do not have permission to delete orders."
            }, { status: 403 });
        }

        // Get the order ID from the URL
        const { id } = await params;

        // Validate the order ID
        if (!Number.isSafeInteger(Number(id)) || Number(id) < 1) {
            return Response.json({
                error: "Invalid order ID."
            }, { status: 400 });
        }

        // Delete the selected order from Neon
        const result = await pool.query(
            `DELETE FROM orders
             WHERE id = $1
             RETURNING *`,
            [Number(id)]
        );

        // Check whether the order exists
        if (result.rows.length === 0) {
            return Response.json({
                error: "Order not found."
            }, { status: 404 });
        }

        // Return a success message
        return Response.json({
            message: "Order deleted successfully!"
        });

    }
    catch (error) {
        return Response.json({
            error: "Something went wrong. Please try again."
        }, { status: 500 });
    }
}

