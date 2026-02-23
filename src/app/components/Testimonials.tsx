"use client";

import { motion } from "framer-motion";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

const testimonials = [
    {
        text: "I've tried Goodreads and a dozen other apps. Nothing comes close to Folio. The reading rooms feel like real community — you're actually in conversation, not shouting into a void.",
        name: "Adaeze Okonkwo",
        detail: "Lagos, Nigeria · 62 books read on Folio",
        initials: "AO",
        gradient: "linear-gradient(135deg, #667eea, #764ba2)",
    },
    {
        text: "The knowledge sessions changed how I read. I finish a book now and immediately want to discuss it. The questions people raise in sessions are genuinely thoughtful — sometimes better than the books themselves.",
        name: "Kofi Mensah",
        detail: "Accra, Ghana · Session host",
        initials: "KM",
        gradient: "linear-gradient(135deg, #f093fb, #f5576c)",
    },
    {
        text: "I started a reading challenge I honestly expected to quit. The community accountability kept me going. I've read 24 books this year — more than my entire previous decade combined.",
        name: "Temi Nwosu",
        detail: "Abuja, Nigeria · 24 books this year",
        initials: "TN",
        gradient: "linear-gradient(135deg, #4facfe, #00f2fe)",
    },
];

export default function Testimonials() {
    return (
        <section className="testimonials" id="testimonials">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
            >
                <div className="section-eyebrow">From our readers</div>
                <h2 className="section-title">
                    What the
                    <br />
                    <span className="ital">community</span> says.
                </h2>
            </motion.div>

            <div className="testimonials-grid">
                {testimonials.map((t, i) => (
                    <motion.div
                        key={t.name}
                        className="testimonial-card"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.12 }}
                        variants={fadeUp}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                        <div className="stars">★★★★★</div>
                        <div className="testimonial-quote">&ldquo;</div>
                        <p className="testimonial-text">{t.text}</p>
                        <div className="testimonial-author">
                            <div
                                className="t-avatar"
                                style={{ background: t.gradient }}
                            >
                                {t.initials}
                            </div>
                            <div>
                                <div className="t-name">{t.name}</div>
                                <div className="t-detail">{t.detail}</div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
