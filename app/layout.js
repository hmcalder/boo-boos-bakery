import Link from "next/link";
import "./globals.css";
import LogoutButton from "./components/logoutButton";
import { getCurrentUser } from "../lib/session";

export const metadata = {
  title: "Boo Boo's Bakery",
  description: "Homemade with love, baked with faith."
};


export default async function RootLayout({ children }) {  //shared page setup


  //making it either say login OR logout. Not both 
  const user = await getCurrentUser();

  let adminLink = null;

  if (user && user.role === "admin") {
    adminLink = <Link href="/admin">Admin Dashboard</Link>;
  }

  let accountLink;

  if (user) {
    accountLink = <LogoutButton />;
  }

  else {
    accountLink = <Link href="/login">Login</Link>
  }
  return (
    <html lang="en">
      <body>
        <header>
          <h1>Boo Boo's Bakery</h1>

          <nav>
            <Link href="/">Home</Link>
            <Link href="/menu">Menu</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/order">Order</Link>
            <Link href="/my-orders">My Orders</Link>
            {adminLink}
            {accountLink}
          </nav>
        </header>

        {children}

        <footer>
          <p>Boo Boo's Bakery</p>

          <a
            href="https://www.instagram.com/love_isbaking/"
            target="_blank"
            rel="noopener noreferrer"
            className="instagram-link"
          >
            Follow Me on Instagram @love_isbaking!
          </a>
        </footer>
      </body>
    </html>
  );
}