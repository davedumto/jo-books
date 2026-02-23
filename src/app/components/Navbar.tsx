"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth > 720) {
                setMenuOpen(false);
            }
        };

        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav id="nav" className={`${scrolled ? "scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}>
            <a href="#" className="nav-logo">
                <Image src="/logo.png" alt="JO Books" width={130} height={50} priority />
            </a>
            <div className="nav-links">
                <a href="#features">Discover</a>
                <a href="#reading-rooms">Reading Rooms</a>
                <a href="#sessions">Sessions</a>
                <a href="#testimonials">Reviews</a>
                <a href="#" className="nav-cta">
                    Join Free
                </a>
            </div>
            <button
                type="button"
                className={`nav-toggle ${menuOpen ? "active" : ""}`}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                onClick={() => setMenuOpen((prev) => !prev)}
            >
                <span />
                <span />
                <span />
            </button>

            <div id="mobile-nav" className={`mobile-menu ${menuOpen ? "open" : ""}`}>
                <a href="#features" onClick={closeMenu}>
                    Discover
                </a>
                <a href="#reading-rooms" onClick={closeMenu}>
                    Reading Rooms
                </a>
                <a href="#sessions" onClick={closeMenu}>
                    Sessions
                </a>
                <a href="#testimonials" onClick={closeMenu}>
                    Reviews
                </a>
                <a href="#" className="mobile-menu-cta" onClick={closeMenu}>
                    Join Free
                </a>
            </div>
        </nav>
    );
}
