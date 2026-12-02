import { getCurrentUser } from "../../lib/session";

export default async function TestSession() {

    const user = await getCurrentUser();

    if (!user) {
        return <p>No customer is currently logged in.</p>;
    }
    else {
        return (
            <main>
                <h2>Welcome, {user.name}!</h2>
                <p>Your email: {user.email}</p>
            </main>
        );
    }
}