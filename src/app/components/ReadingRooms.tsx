"use client";

import { motion } from "framer-motion";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

export default function ReadingRooms() {
    return (
        <section className="reading-rooms" id="reading-rooms">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                style={{ position: "relative", zIndex: 1 }}
            >
                <div className="section-eyebrow">Reading Rooms</div>
                <h2 className="section-title">
                    Find your
                    <br />
                    <span className="ital">community</span> of readers.
                </h2>
                <p className="section-desc">
                    Rooms for every kind of reader — from African literature lovers to
                    stoic philosophers.
                </p>
            </motion.div>

            <div
                className="rooms-grid"
                style={{ position: "relative", zIndex: 1 }}
            >
                {/* Card 1 - Featured */}
                <motion.div
                    className="room-card room-card-1"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    variants={fadeUp}
                    transition={{ duration: 0.5, delay: 0.08 }}
                >
                    <div className="room-badge badge-active">Live Now</div>
                    <h3>The Thinkers&apos; Lounge</h3>
                    <p className="room-book">
                        Currently reading:{" "}
                        <em>The Courage to Be Disliked</em> — Ichiro Kishimi
                    </p>
                    <p className="room-big-text">
                        Philosophy, psychology, and the kind of ideas that change how you
                        see the world. Our most active room, open to curious minds of all
                        backgrounds.
                    </p>
                    <div className="room-progress">
                        <div className="room-progress-fill" style={{ width: "62%" }} />
                    </div>
                    <div
                        style={{
                            fontSize: "0.72rem",
                            color: "rgba(247,242,233,0.3)",
                            marginTop: 7,
                            marginBottom: 28,
                        }}
                    >
                        62% through the book
                    </div>
                    <div className="room-members">
                        <div className="room-avatars">
                            <div className="room-avatar av-a">AO</div>
                            <div className="room-avatar av-b">NK</div>
                            <div className="room-avatar av-c">SI</div>
                            <div className="room-avatar av-d">JM</div>
                            <div className="room-avatar av-e">+48</div>
                        </div>
                        <span className="room-members-text">52 members reading</span>
                    </div>
                    <a
                        href="#"
                        className="room-cta-link"
                        style={{ marginTop: 28 }}
                    >
                        Join this room →
                    </a>
                </motion.div>

                {/* Card 2 */}
                <motion.div
                    className="room-card room-card-2"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    variants={fadeUp}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <div className="room-badge badge-reading">Reading</div>
                    <h3>African Voices</h3>
                    <p className="room-book">Things Fall Apart — Chinua Achebe</p>
                    <div className="room-progress">
                        <div className="room-progress-fill" style={{ width: "88%" }} />
                    </div>
                    <div
                        style={{
                            fontSize: "0.72rem",
                            color: "rgba(247,242,233,0.3)",
                            margin: "7px 0 16px",
                        }}
                    >
                        88% complete
                    </div>
                    <div className="room-members">
                        <div className="room-avatars">
                            <div className="room-avatar av-a">CE</div>
                            <div className="room-avatar av-b">TO</div>
                            <div className="room-avatar av-e">+29</div>
                        </div>
                        <span className="room-members-text">31 members</span>
                    </div>
                </motion.div>

                {/* Card 3 */}
                <motion.div
                    className="room-card room-card-3"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    variants={fadeUp}
                    transition={{ duration: 0.5, delay: 0.16 }}
                >
                    <div className="room-badge badge-active">Live Now</div>
                    <h3>Growth Readers</h3>
                    <p className="room-book">Atomic Habits — James Clear</p>
                    <div className="room-progress">
                        <div className="room-progress-fill" style={{ width: "40%" }} />
                    </div>
                    <div
                        style={{
                            fontSize: "0.72rem",
                            color: "rgba(247,242,233,0.3)",
                            margin: "7px 0 16px",
                        }}
                    >
                        Week 2 of 5
                    </div>
                    <div className="room-members">
                        <div className="room-avatars">
                            <div className="room-avatar av-c">EM</div>
                            <div className="room-avatar av-d">BB</div>
                            <div className="room-avatar av-a">+41</div>
                        </div>
                        <span className="room-members-text">43 members</span>
                    </div>
                </motion.div>

                {/* Card 4 */}
                <motion.div
                    className="room-card room-card-4"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    variants={fadeUp}
                    transition={{ duration: 0.5, delay: 0.24 }}
                >
                    <div className="room-badge badge-upcoming">Starting Soon</div>
                    <h3>Sci-Fi Frontiers</h3>
                    <p className="room-book">Next: Dune — Frank Herbert</p>
                    <div style={{ marginTop: 16 }}>
                        <div className="room-members">
                            <div className="room-avatars">
                                <div className="room-avatar av-b">ZA</div>
                                <div className="room-avatar av-e">+17</div>
                            </div>
                            <span className="room-members-text">
                                18 joined, starts Feb 28
                            </span>
                        </div>
                    </div>
                </motion.div>

                {/* Card 5 */}
                <motion.div
                    className="room-card room-card-5"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    variants={fadeUp}
                    transition={{ duration: 0.5, delay: 0.32 }}
                >
                    <div className="room-badge badge-reading">Reading</div>
                    <h3>Business Minds</h3>
                    <p className="room-book">Zero to One — Peter Thiel</p>
                    <div className="room-progress">
                        <div className="room-progress-fill" style={{ width: "55%" }} />
                    </div>
                    <div
                        style={{
                            fontSize: "0.72rem",
                            color: "rgba(247,242,233,0.3)",
                            margin: "7px 0 16px",
                        }}
                    >
                        Halfway through
                    </div>
                    <div className="room-members">
                        <div className="room-avatars">
                            <div className="room-avatar av-d">KO</div>
                            <div className="room-avatar av-a">+22</div>
                        </div>
                        <span className="room-members-text">23 members</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
