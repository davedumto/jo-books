"use client";

import { motion } from "framer-motion";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

const stats = [
    { num: "12", sup: "K+", label: "Active Readers worldwide" },
    { num: "3.4", sup: "K", label: "Honest book reviews written" },
    { num: "240", sup: "+", label: "Knowledge sessions hosted" },
    { num: "98", sup: "%", label: "Say their love of reading grew" },
];

export default function Stats() {
    return (
        <section className="stats">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                style={{ textAlign: "center", maxWidth: 540, margin: "0 auto" }}
            >
                <div className="section-eyebrow" style={{ justifyContent: "center" }}>
                    By the Numbers
                </div>
                <h2 className="section-title">
                    A community that
                    <br />
                    <span className="ital">loves</span> to read.
                </h2>
            </motion.div>

            <div className="stats-grid">
                {stats.map((s, i) => (
                    <motion.div
                        key={s.label}
                        className="stat-item"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.12 }}
                        variants={fadeUp}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                        <div className="stat-num">
                            {s.num}
                            <span className="sup">{s.sup}</span>
                        </div>
                        <div className="stat-label">{s.label}</div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
