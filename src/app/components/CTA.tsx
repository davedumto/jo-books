"use client";

import { motion } from "framer-motion";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

export default function CTA() {
    return (
        <section className="cta-section">
            <div className="cta-inner">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    variants={fadeUp}
                    transition={{ duration: 0.5 }}
                >
                    <div className="section-eyebrow">Get Started Today</div>
                </motion.div>
                <motion.h2
                    className="section-title"
                    style={{ marginTop: 10 }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    variants={fadeUp}
                    transition={{ duration: 0.5, delay: 0.05 }}
                >
                    Your next great
                    <br />
                    <span className="ital">read</span> is waiting.
                </motion.h2>
                <motion.p
                    className="section-desc"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    variants={fadeUp}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    Join thousands of curious readers. Discover books you&apos;ll love,
                    join conversations that matter, and grow with a community that reads
                    deeply.
                </motion.p>
                <motion.div
                    className="cta-actions"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    variants={fadeUp}
                    transition={{ duration: 0.5, delay: 0.15 }}
                >
                    <a href="#" className="btn-cream">
                        Create Free Account
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path
                                d="M1 7h12M8 2l5 5-5 5"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </a>
                    <a href="#" className="btn-outline-cream">
                        View Reading Rooms
                    </a>
                </motion.div>
                <motion.p
                    className="cta-small-text"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    variants={fadeUp}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    No credit card required · Free forever plan available
                </motion.p>
            </div>
        </section>
    );
}
