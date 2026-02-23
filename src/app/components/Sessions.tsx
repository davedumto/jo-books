"use client";

import { motion } from "framer-motion";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

type SessionIconName = "brain" | "writing" | "globe";

function SessionIcon({ name }: { name: SessionIconName }) {
    const common = {
        width: 22,
        height: 22,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        "aria-hidden": true,
    };

    switch (name) {
        case "brain":
            return (
                <svg {...common}>
                    <path d="M9.5 5.5a3 3 0 1 1 5 2.3A3 3 0 1 1 14 14h-4a3 3 0 1 1-2.5-5.3A3 3 0 0 1 9.5 5.5z" />
                    <path d="M10 10.5h4" />
                    <path d="M12 10.5v6" />
                </svg>
            );
        case "writing":
            return (
                <svg {...common}>
                    <path d="M4 20h4l10-10a2.1 2.1 0 0 0-3-3L5 17z" />
                    <path d="M13.5 6.5l4 4" />
                    <path d="M4 20h16" />
                </svg>
            );
        case "globe":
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

const sessions = [
    {
        icon: "brain" as const,
        iconClass: "icon-gold",
        title: "The Psychology of Decisions — A Kahneman Deep Dive",
        desc: "We go beyond the summary. Chapter analysis, real-world applications, and group debate on cognitive bias.",
        time: "TODAY · 7:00 PM WAT",
        attendees: "48 attending",
    },
    {
        icon: "writing" as const,
        iconClass: "icon-terra",
        title: "Writing to Think: Journaling Lessons from Great Authors",
        desc: "How writers use notebooks, letters, and essays to sharpen their thinking. With three community authors.",
        time: "FEB 26 · 6:00 PM WAT",
        attendees: "31 attending",
    },
    {
        icon: "globe" as const,
        iconClass: "icon-sage",
        title: "African Speculative Fiction — What the Genre Is Becoming",
        desc: "Exploring Afrofuturism, the writers redefining it, and what makes the genre unlike anything from the West.",
        time: "MAR 1 · 8:00 PM WAT",
        attendees: "62 attending",
    },
];

export default function Sessions() {
    return (
        <section className="sessions" id="sessions">
            <div className="sessions-flex">
                <div className="sessions-text">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.12 }}
                        variants={fadeUp}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="section-eyebrow">Knowledge Sessions</div>
                    </motion.div>
                    <motion.h2
                        className="section-title"
                        style={{ maxWidth: 440 }}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.12 }}
                        variants={fadeUp}
                        transition={{ duration: 0.5, delay: 0.05 }}
                    >
                        Ideas that go <span className="ital">deeper</span> than the page.
                    </motion.h2>
                    <motion.p
                        className="section-desc"
                        style={{ marginTop: 18 }}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.12 }}
                        variants={fadeUp}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        Live and recorded sessions where readers go beyond the book —
                        breaking down ideas, debating themes, and making connections across
                        disciplines.
                    </motion.p>
                    <motion.a
                        href="#"
                        className="btn-primary"
                        style={{ marginTop: 36, display: "inline-flex" }}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.12 }}
                        variants={fadeUp}
                        transition={{ duration: 0.5, delay: 0.15 }}
                    >
                        Browse All Sessions
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path
                                d="M1 7h12M8 2l5 5-5 5"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </motion.a>
                </div>

                <div className="sessions-cards">
                    {sessions.map((s, i) => (
                        <motion.div
                            key={s.title}
                            className="session-card"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.12 }}
                            variants={fadeUp}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <div className={`session-icon ${s.iconClass}`}>
                                <SessionIcon name={s.icon} />
                            </div>
                            <div className="session-content">
                                <h4>{s.title}</h4>
                                <p>{s.desc}</p>
                                <div className="session-meta">
                                    <span className="session-time">{s.time}</span>
                                    <span className="session-attendees">{s.attendees}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
