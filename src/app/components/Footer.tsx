import Image from "next/image";

export default function Footer() {
    return (
        <footer>
            <div className="footer-top">
                <div>
                    <div className="footer-logo">
                        <Image
                            src="/logo.png"
                            alt="JO Books"
                            width={120}
                            height={37}
                            style={{ filter: "brightness(0) invert(1)" }}
                        />
                    </div>
                    <p className="footer-tagline">
                        Where curious readers come to read, review, and grow — together.
                    </p>
                </div>
                <div style={{ display: "flex", gap: 60, flexWrap: "wrap" as const }}>
                    <div className="footer-links-group">
                        <h4>Platform</h4>
                        <a href="#">Reading Rooms</a>
                        <a href="#">Book Reviews</a>
                        <a href="#">Knowledge Sessions</a>
                        <a href="#">Challenges</a>
                        <a href="#">Recommendations</a>
                    </div>
                    <div className="footer-links-group">
                        <h4>Community</h4>
                        <a href="#">Discover Readers</a>
                        <a href="#">Top Shelves</a>
                        <a href="#">Community Blog</a>
                        <a href="#">Events</a>
                    </div>
                    <div className="footer-links-group">
                        <h4>Company</h4>
                        <a href="#">About Folio</a>
                        <a href="#">Manifesto</a>
                        <a href="#">Press</a>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Use</a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p className="footer-bottom-text">
                    © 2026 Folio. Made with care for readers everywhere.
                </p>
                <div className="footer-socials">
                    <a href="#" className="footer-social">
                        X
                    </a>
                    <a href="#" className="footer-social">
                        IG
                    </a>
                    <a href="#" className="footer-social">
                        TW
                    </a>
                    <a href="#" className="footer-social">
                        LI
                    </a>
                </div>
            </div>
        </footer>
    );
}
