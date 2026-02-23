const categories = [
    "Fiction & Literature",
    "Non-Fiction Favourites",
    "Philosophy",
    "Science & Technology",
    "Self-Development",
    "History",
    "Psychology",
    "Business & Economics",
    "Biography",
    "African Literature",
    "World Classics",
];

export default function Marquee() {
    // Duplicate for seamless loop
    const items = [...categories, ...categories];

    return (
        <div className="marquee-section">
            <div className="marquee-track">
                {items.map((cat, i) => (
                    <div className="marquee-item" key={i}>
                        <span className="dot" />
                        {cat}
                    </div>
                ))}
            </div>
        </div>
    );
}
