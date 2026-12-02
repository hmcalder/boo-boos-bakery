import { randomBytes, createHash } from "crypto";
import { pool } from "./db";
import { cookies } from "next/headers";

export function generateSessionToken() {
    const token = randomBytes(32).toString("hex");

    return token;
}

//hash the session toekn before stroing it in neon 
export function hashSessionToken(token) {

    const hashedToken = createHash("sha256")
        .update(token)
        .digest("hex");

    return hashedToken;

}

//save new login session into neon
export async function createSession(userId) {

    const token = generateSessionToken();
    const hashedToken = hashSessionToken(token);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await pool.query(
        "INSERT INTO sessions (user_id, session_token_hash, expires_at) VALUES ($1, $2, $3)",
        [userId, hashedToken, expiresAt]
    );

    return token;


}


//get the currently logged in function
export async function getCurrentUser() {

    const cookieStore = await cookies();

    const sessionCookie = cookieStore.get("session");

    if (!sessionCookie) {
        return null;
    }

    //hash the token from the customer's cookie
    const hashedToken = hashSessionToken(sessionCookie.value);

    //find the matching session and customer in Neon
    const result = await pool.query(
        `SELECT users.id, users.name, users.email, users.role
     FROM sessions
     JOIN users ON sessions.user_id = users.id
     WHERE sessions.session_token_hash = $1
     AND sessions.expires_at > NOW()`,
        [hashedToken]
    );

    //check if a valid session was found
    if (result.rows.length === 0) {
        return null;
    }
    else {
        return result.rows[0];
    }
}