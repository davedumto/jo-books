"use client";

import { motion } from "framer-motion";
import MagicBento from "./MagicBento";

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

export default function Hero() {
    return (
        <section className="hero">
            <div className="hero-bg-circle hero-bg-circle-1" />
            <div className="hero-bg-circle hero-bg-circle-2" />
            <div className="hero-bg-circle hero-bg-circle-3" />

            <motion.div
                className="hero-eyebrow"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                A community for curious readers
            </motion.div>

            <h1 className="hero-headline">
                <span className="line">
                    <motion.span
                        initial={{ opacity: 0, y: 80 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                        Read with
                    </motion.span>
                </span>
                <span className="line">
                    <motion.span
                        initial={{ opacity: 0, y: 80 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <em className="italic">kindred</em>
                    </motion.span>
                </span>
                <span className="line">
                    <motion.span
                        initial={{ opacity: 0, y: 80 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                        minds.
                    </motion.span>
                </span>
            </h1>

            <motion.p
                className="hero-sub"
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                transition={{ duration: 0.6, delay: 0.7 }}
            >
                JO Books brings together book lovers who don&apos;t just read they
                discuss, dissect, and grow. Join curated reading rooms, write honest
                reviews, and share knowledge with a community that gets it.
            </motion.p>

            <motion.div
                className="hero-actions"
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                transition={{ duration: 0.6, delay: 0.85 }}
            >
                <a href="#" className="btn-primary">
                    Start Reading Free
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
                <a href="#" className="btn-ghost">
                    Explore Reading Rooms
                </a>
            </motion.div>

            <motion.div
                className="hero-meta"
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                transition={{ duration: 0.6, delay: 1.0 }}
            >
                <div className="hero-meta-item">
                    <div className="hero-meta-num">12K+</div>
                    <div className="hero-meta-label">Active Readers</div>
                </div>
                <div className="hero-meta-divider" />
                <div className="hero-meta-item">
                    <div className="hero-meta-num">3,400</div>
                    <div className="hero-meta-label">Books Reviewed</div>
                </div>
                <div className="hero-meta-divider" />
                <div className="hero-meta-item">
                    <div className="hero-meta-num">240+</div>
                    <div className="hero-meta-label">Live Sessions</div>
                </div>
            </motion.div>

            <div className="hero-books">
                <MagicBento />
            </div>
        </section>
    );
}
