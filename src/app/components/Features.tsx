"use client";

import { motion } from "framer-motion";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

type FeatureIconName =
    | "reading-rooms"
    | "reviews"
    | "sessions"
    | "recommendations"
    | "challenges"
    | "global-shelves";

function FeatureIcon({ name }: { name: FeatureIconName }) {
    const common = {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        "aria-hidden": true,
    };

    switch (name) {
        case "reading-rooms":
            return (
                <svg {...common}>
                    <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H20v14H6.5A2.5 2.5 0 0 0 4 20z" />
                    <path d="M4 6.5V20" />
                    <path d="M8 8h8" />
                    <path d="M8 12h8" />
                </svg>
            );
        case "reviews":
            return (
                <svg {...common}>
                    <path d="M12 3l2.7 5.4 6 .9-4.3 4.2 1 5.9L12 16.7l-5.4 2.8 1-5.9L3.3 9.3l6-.9z" />
                </svg>
            );
        case "sessions":
            return (
                <svg {...common}>
                    <path d="M12 4v16" />
                    <path d="M4 12h16" />
                    <path d="M6.5 6.5l11 11" />
                    <path d="M17.5 6.5l-11 11" />
                </svg>
            );
        case "recommendations":
            return (
                <svg {...common}>
                    <path d="M12 3l1.8 5.5h5.8l-4.7 3.4 1.8 5.5L12 14l-4.7 3.4 1.8-5.5L4.4 8.5h5.8z" />
                    <path d="M12 8v4" />
                    <path d="M12 15h.01" />
                </svg>
            );
        case "challenges":
            return (
                <svg {...common}>
                    <path d="M7 3v4" />
                    <path d="M17 3v4" />
                    <rect x="4" y="6" width="16" height="14" rx="2" />
                    <path d="M4 10h16" />
                    <path d="M12 13v4" />
                    <path d="M10 15h4" />
                </svg>
            );
        case "global-shelves":
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18" />
                    <path d="M12 3a14 14 0 0 1 0 18" />
                    <path d="M12 3a14 14 0 0 0 0 18" />
                </svg>
            );
        default:
            return null;
    }
}

const features = [
    {
        num: "01",
        icon: "reading-rooms" as const,
        iconClass: "icon-gold",
        title: "Curated Reading Rooms",
        desc: "Join themed rooms by genre, author, or topic. Every room has a reading schedule, discussion threads, and a tight-knit group of committed readers.",
        tag: "Community · Async & Live",
    },
    {
        num: "02",
        icon: "reviews" as const,
        iconClass: "icon-terra",
        title: "Honest, Thoughtful Reviews",
        desc: "Write reviews that go beyond stars. Structure your thoughts with chapter-by-chapter notes, highlight favourite passages, and see what resonated with others.",
        tag: "Reviews · Rich Format",
    },
    {
        num: "03",
        icon: "sessions" as const,
        iconClass: "icon-sage",
        title: "Knowledge Sessions",
        desc: "Live and recorded sessions where readers go deep — dissecting ideas, debating themes, and connecting dots across different books and disciplines.",
        tag: "Live Sessions · Recorded",
    },
    {
        num: "04",
        icon: "recommendations" as const,
        iconClass: "icon-gold",
        title: "Smart Recommendations",
        desc: "Folio learns what you love and surfaces books you'll actually care about — based on your reading history, interests, and what your circle is reading.",
        tag: "Personalised",
    },
    {
        num: "05",
        icon: "challenges" as const,
        iconClass: "icon-terra",
        title: "Reading Challenges",
        desc: "Set monthly or annual reading goals and join community-wide challenges. Accountability and friendly competition make the habit stick.",
        tag: "Goals · Streaks",
    },
    {
        num: "06",
        icon: "global-shelves" as const,
        iconClass: "icon-sage",
        title: "Global & Local Shelves",
        desc: "Discover the most-read books in Lagos, Nairobi, London, or worldwide. See what's trending in your city and across the Folio community.",
        tag: "Global Insights",
    },
];

export default function Features() {
    return (
        <section className="features" id="features">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
            >
                <div className="section-eyebrow">Why Folio</div>
                <h2 className="section-title">
                    Reading is better
                    <br />
                    when it&apos;s <span className="ital">shared.</span>
                </h2>
                <p className="section-desc">
                    Every great book deserves a great conversation. Folio gives you the
                    space and the people to have it.
                </p>
            </motion.div>

            <div className="features-grid">
                {features.map((f, i) => (
                    <motion.div
                        key={f.num}
                        className="feature-card"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.12 }}
                        variants={fadeUp}
                        transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                    >
                        <div className="feature-num">{f.num}</div>
                        <div className={`feature-icon ${f.iconClass}`}>
                            <FeatureIcon name={f.icon} />
                        </div>
                        <h3>{f.title}</h3>
                        <p>{f.desc}</p>
                        <div className="feature-tag">{f.tag}</div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
