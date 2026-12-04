import Link from "next/link";
import "./style/Header.css";

export default function Header() {
  return (
    <header className="header">
      <h2>MyWebsite</h2>

      <nav className="nav" >
        <Link href="/">Home</Link>
        <Link href="/about">About Us</Link>
        <Link href="/services">Services</Link>
        <Link href="/gallery">Gallery</Link>
        <Link href="/contact">Contact Us</Link>
      </nav>
    </header>
  );
}
