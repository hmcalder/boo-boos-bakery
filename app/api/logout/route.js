import {pool} from "../../../lib/db";
import { hashSessionToken } from "@/lib/session";
import { cookies } from "next/headers";

export async function POST() {

    try {
        const cookieStore = await cookies();

        const sessionCookie = cookieStore.get("session");

        if (sessionCookie) {
            const hashedToken = hashSessionToken(sessionCookie.value);

            await pool.query(
                "DELETE FROM sessions WHERE session_token_hash = $1",
                [hashedToken]
            );
        }

        cookieStore.delete("session");

        return Response.json({
            message: "Logged out successfully!"
        });
    }
    catch (error) {
        return Response.json({
            error: "Something went wrong. Please try again."
        }, { status: 500 });
    }
}