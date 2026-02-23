"use client";

import { motion } from "framer-motion";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

const steps = [
    {
        num: "01",
        title: "Create your shelf",
        desc: "Sign up and build your reading profile. Add books you've read, want to read, and are reading right now.",
    },
    {
        num: "02",
        title: "Join a Reading Room",
        desc: "Browse curated rooms by genre or theme, or start your own. Set your reading pace and jump into discussions.",
    },
    {
        num: "03",
        title: "Review & React",
        desc: "Leave chapter notes, write structured reviews, and react to what others are saying in real time.",
    },
    {
        num: "04",
        title: "Join a Live Session",
        desc: "Attend knowledge sessions hosted by community members and guest experts. Watch recordings anytime.",
    },
];

export default function HowItWorks() {
    return (
        <section className="how">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                style={{ textAlign: "center", maxWidth: 640, margin: "0 auto" }}
            >
                <div className="section-eyebrow" style={{ justifyContent: "center" }}>
                    How It Works
                </div>
                <h2 className="section-title">
                    From shelf to
                    <br />
                    <span className="ital">conversation</span> in minutes.
                </h2>
            </motion.div>

            <div className="how-steps">
                {steps.map((s, i) => (
                    <motion.div
                        key={s.num}
                        className="how-step"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.12 }}
                        variants={fadeUp}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                        <div className="how-step-num">{s.num}</div>
                        <h3>{s.title}</h3>
                        <p>{s.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
